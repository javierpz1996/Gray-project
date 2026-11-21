import Image from "next/image";
import Link from "next/link";
import { Design2NewsSection } from "@/components/home/design-2/design-2-news-section";
import "./reference-clone.css";

const OFFICIAL_X = "https://x.com/giant_ojosama";

const referenceNews = [
  {
    date: "2026.10.02",
    title: "キャラクターPV 全5本の公開スケジュールを発表！",
    href: OFFICIAL_X,
  },
  {
    date: "2026.10.02",
    title: "キャラクターPV 第1弾「富士動 機子 編」を公開！",
    href: OFFICIAL_X,
  },
  {
    date: "2026.09.04",
    title: "富士動 機子役・芹澤 優、Dr.セバスチャン役・榎木淳弥 コメント到着！",
    href: OFFICIAL_X,
  },
] as const;

const staff = [
  { role: "監督", name: "博史池畠" },
  { role: "助監督", name: "大島克也" },
  { role: "キャラクターデザイン・総作画監督", name: "満田 一" },
  { role: "シリーズ構成・脚本", name: "佐藤 裕" },
  { role: "アニメーション制作", name: "タツノコプロ" },
] as const;

const cast = [
  { role: "富士動 機子", name: "芹澤 優" },
  { role: "Dr.セバスチャン", name: "榎木淳弥" },
  { role: "伊東マドカ", name: "今柳りさ" },
  { role: "ステラ", name: "川口莉奈" },
] as const;

/** Clon de la home de giant-ojosama-anime.com (NEWS, intro y staff&cast). */
export function ReferenceClone() {
  return (
    <div className="ref-page">
      <Design2NewsSection id="ref-news" title="NEWS" items={referenceNews} />

      <section className="ref-intro" id="ref-introduction">
        <div className="ref-intro__bg" aria-hidden />
        <div className="ref-intro__decor ref-intro__decor--r" aria-hidden />
        <div className="ref-intro__decor ref-intro__decor--l" aria-hidden />
        <h2 className="ref-intro__title">
          <Image
            src="/media/referencia/titulo-intro.png"
            alt="INTRODUCTION"
            width={1400}
            height={240}
            unoptimized
          />
        </h2>
        <div className="ref-intro__grid">
          <div className="ref-intro__photo-wrap">
            <div className="ref-intro__photo" aria-hidden />
            <div className="ref-intro__can" aria-hidden />
          </div>
          <div className="ref-intro__text">
            <Image
              className="ref-intro__lead"
              src="/media/referencia/texto-intro.png"
              alt=""
              width={1200}
              height={140}
              unoptimized
            />
            <p>
              4歳の誕生日プレゼントにもらった自分の街と住民を心から愛する機子は、執事兼研究者のDr.セバスチャンとともに街の成長に励んでいた。そして10年と少しの時が経ち、大きくなった機子と街……に
              <span>巨大な侵略者がやってきた⁉</span>
              <br />
              セバスに渡されたドリンクを口にする機子。しかしそれは、新開発の巨大化ドリンクだった！「おーっほっほっほ‼この機子みずから侵略者に手を下し、街を守って差し上げますわ‼」お得意の調子こきで、街ごと巻き込んだ
              <span>巨大化バトルが始まる！</span>
            </p>
          </div>
        </div>
        <div className="ref-intro__cut" aria-hidden />
      </section>

      <section className="ref-staff" id="ref-staff-cast">
        <div className="ref-staff__bg" aria-hidden />
        <h2 className="ref-staff__title">
          <Image
            src="/media/referencia/titulo-staff-cast-2.png"
            alt="スタッフ＆キャスト"
            width={1200}
            height={160}
            unoptimized
          />
        </h2>
        <p className="ref-staff__title-en">
          <Image
            src="/media/referencia/titulo-staff-cast-1.png"
            alt="STAFF & CAST"
            width={1200}
            height={180}
            unoptimized
          />
        </p>

        <div className="ref-staff__blocks">
          <section className="ref-sc">
            <h3>ORIGINAL</h3>
            <ul>
              <li>
                <p className="ref-sc__role">原作</p>
                <p className="ref-sc__name">
                  肉村Q<span>「ジャイアントお嬢様」</span>
                </p>
                <p className="ref-sc__note">（小学館「サンデーうぇぶりSSC」刊）</p>
              </li>
            </ul>
          </section>

          <section className="ref-sc">
            <h3>STAFF</h3>
            <ul>
              {staff.map((item) => (
                <li key={item.role}>
                  <p className="ref-sc__role">{item.role}</p>
                  <p className="ref-sc__name">{item.name}</p>
                </li>
              ))}
            </ul>
          </section>

          <section className="ref-sc">
            <h3>CAST</h3>
            <ul>
              {cast.map((item) => (
                <li key={item.role}>
                  <p className="ref-sc__role">{item.role}</p>
                  <p className="ref-sc__name">{item.name}</p>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <div className="ref-staff__video-wrap">
          <video
            className="ref-staff__video"
            src="/media/referencia/sword.webm"
            autoPlay
            muted
            loop
            playsInline
            aria-hidden
          />
        </div>

        <div className="ref-staff__decor ref-staff__decor--1" aria-hidden />
        <div className="ref-staff__decor ref-staff__decor--2" aria-hidden />
        <div className="ref-staff__decor ref-staff__decor--3" aria-hidden />
      </section>

      <footer className="ref-footer">
        <Link href={OFFICIAL_X} target="_blank" rel="noopener noreferrer">
          OFFICIAL X
        </Link>
        <p>©肉村Q／小学館／富士動グループ映像広報部門</p>
      </footer>
    </div>
  );
}
