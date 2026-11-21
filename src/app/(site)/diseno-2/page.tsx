import { HomePageView } from "@/components/home/home-page-view";
import { ScrollTopButton } from "@/components/layout/scroll-top-button";
import { SmoothScroll } from "@/components/layout/smooth-scroll";

/** Home oficial del sitio. */
export default function Page({ searchParams }: PageProps<"/diseno-2">) {
  return (
    <>
      <HomePageView searchParams={searchParams} stockMedia />
      <SmoothScroll />
      <ScrollTopButton />
    </>
  );
}
