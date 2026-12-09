import type { ReactNode } from "react";
import { BackgroundFx } from "./BackgroundFx";
import { CurrentYear } from "./CurrentYear";
import { ScrollProgress } from "./ScrollProgress";
import { ServiceWorkerRegister } from "./ServiceWorkerRegister";
import { Topbar } from "./Topbar";

/**
 * トップページ以外のページ（サービス詳細・セクション独立ページ）の共通の外枠。
 * トップバーはトップページのセクションへ遷移するリンク（接頭辞 "/"）で描く。
 */
export function SiteChrome({ children }: { children: ReactNode }) {
  return (
    <>
      <BackgroundFx />
      <ScrollProgress />
      <Topbar hrefPrefix="/" />

      <main>{children}</main>

      <footer className="footer">
        <p>
          © <CurrentYear /> まぶ
        </p>
      </footer>

      <ServiceWorkerRegister />
    </>
  );
}
