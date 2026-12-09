import { AboutSection } from "@/components/AboutSection";
import { AnchorScroll } from "@/components/AnchorScroll";
import { BackgroundFx } from "@/components/BackgroundFx";
import { CommunitySection } from "@/components/CommunitySection";
import { CurrentYear } from "@/components/CurrentYear";
import { DevSection } from "@/components/DevSection";
import { Hero } from "@/components/Hero";
import { LinksSection } from "@/components/LinksSection";
import { Marquee } from "@/components/Marquee";
import { NewsSection } from "@/components/NewsSection";
import { Reveal } from "@/components/Reveal";
import { ScrollProgress } from "@/components/ScrollProgress";
import { ServiceWorkerRegister } from "@/components/ServiceWorkerRegister";
import { ServicesExplorer } from "@/components/ServicesExplorer";
import { Topbar } from "@/components/Topbar";

export default function HomePage() {
  return (
    <>
      <BackgroundFx />
      <ScrollProgress />
      <Topbar />

      <Hero />
      <Marquee />

      <main>
        <AboutSection linkToPage />

        <NewsSection linkToPage />

        <Reveal as="section" id="services" className="section">
          <h2 className="section-title">Webサービス</h2>
          <p className="section-lead">個人開発した Web サービスの一覧です。すべてブラウザだけで動きます（インストール・登録不要）。カードを開くと各サービスの詳細ページへ進みます。</p>
          <ServicesExplorer />
        </Reveal>

        <CommunitySection linkToPage />

        <DevSection linkToPage />

        <LinksSection linkToPage />
      </main>

      <footer className="footer">
        <p>
          © <CurrentYear /> まぶ
        </p>
      </footer>

      <AnchorScroll />
      <ServiceWorkerRegister />
    </>
  );
}
