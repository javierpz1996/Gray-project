import postcss from "postcss";
import selectorParser from "postcss-selector-parser";
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ROOT = process.cwd();
const SRC = join(ROOT, ".tmp-wb/src");
const OUT = join(ROOT, "src/app/diseno-3/windbreaker.css");
const CSS_BASE = "https://windbreaker-anime.com/assets/teaser/css/";
const CSS_FILES = [
  "styles.wb_teaser_v4.css",
  "styles.wb_op.css",
  "styles.wb_chara-top.css",
  "styles.wb_top-bnr.css",
  "styles.wb_modal.css",
  "top_swiper.css",
];
const SCOPE = "wb3";
const ROOT_STATES = new Set([
  "is-load",
  "is-op-skip",
  "is-op-end",
  "is-menu-open",
  "is-menu-show",
  "is-scroll",
  "is-page-top",
  "is-wb-fixed",
  "is-fixed",
  "is-lock",
  "is-sp-fixed",
  "is-nsn-fixed",
  "is-chara",
]);

const raw = CSS_FILES.map((file) => readFileSync(join(SRC, file), "utf8")).join(
  "\n",
);

const plugin = {
  postcssPlugin: "scope-windbreaker",
  Once(root, { result }) {
    root.walkAtRules((atRule) => {
      if (atRule.name === "charset") atRule.remove();
      if (atRule.name === "import" && atRule.params.includes("fonts.googleapis")) {
        atRule.remove();
      }
    });

    // El original define html { font-size: 62.5% } (1rem = 10px). En este
    // proyecto el root es 16px, así que rem se reescala a 0.625rem.
    const rescaleRem = (value) =>
      value.replace(/(-?\d*\.?\d+)rem\b/g, (_m, number) => {
        const scaled = Number(number) * 0.625;
        return `${Number(scaled.toFixed(4))}rem`;
      });

    root.walkAtRules((atRule) => {
      if (atRule.params && atRule.params.includes("rem")) {
        atRule.params = rescaleRem(atRule.params);
      }
    });

    root.walkDecls((decl) => {
      if (decl.value.includes("rem")) decl.value = rescaleRem(decl.value);
      if (!decl.value.includes("url(")) return;
      decl.value = decl.value.replace(/url\(([^)]+)\)/g, (match, value) => {
        const clean = value.trim().replace(/^['"]|['"]$/g, "");
        if (
          !clean ||
          clean.startsWith("data:") ||
          clean.startsWith("/") ||
          /^https?:/.test(clean)
        ) {
          return `url(${value})`;
        }
        const resolved = new URL(clean, CSS_BASE);
        return `url(${resolved.pathname})`;
      });
    });

    root.walkRules((rule) => {
      const parent = rule.parent;
      if (
        parent &&
        parent.type === "atrule" &&
        /keyframes|font-face/i.test(parent.name)
      ) {
        return;
      }
      if (rule.selectors?.some((s) => s.includes("%"))) return;

      rule.selector = selectorParser((selectors) => {
        selectors.each((selector) => {
          if (!selector.nodes.length) return;
          let rooted = false;

          selector.nodes.forEach((node) => {
            if (node.type === "tag" && (node.value === "html" || node.value === "body")) {
              node.replaceWith(
                selectorParser.className({ value: SCOPE }),
              );
              rooted = true;
            } else if (
              node.type === "pseudo" &&
              (node.value === ":root" || node.value === "html")
            ) {
              node.replaceWith(selectorParser.className({ value: SCOPE }));
              rooted = true;
            }
          });

          const first = selector.first;
          if (!rooted && first?.type === "class" && ROOT_STATES.has(first.value)) {
            selector.prepend(selectorParser.combinator({ value: "" }));
            selector.prepend(selectorParser.className({ value: SCOPE }));
            rooted = true;
          }

          if (!rooted) {
            selector.prepend(selectorParser.combinator({ value: " " }));
            selector.prepend(selectorParser.className({ value: SCOPE }));
          }
        });
      }).processSync(rule.selector);
    });

    if (!result.messages) return;
  },
};

const result = await postcss([plugin]).process(raw, { from: undefined });
const header = `/* Generado por scripts/windbreaker/build-css.mjs — no editar a mano. */\n`;
writeFileSync(OUT, header + result.css);
console.log(`CSS escopado: ${(result.css.length / 1024).toFixed(0)} KB -> ${OUT}`);
