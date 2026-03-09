import type { Metadata } from "next";
import "./globals.css";
import DesignPanel from "@/components/DesignPanel";

export const metadata: Metadata = {
  title: "만세력 사주 — 나의 운명을 읽다",
  description: "생년월일시를 입력하면 사주팔자, 오행 분포, 십신 분석, 대운·세운 운세를 분석해 드립니다.",
  manifest: "/manifest.json",
  themeColor: "#0F0F18",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "키위사주",
  },
  openGraph: {
    title: "만세력 사주",
    description: "나만의 사주팔자를 무료로 확인하세요.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <head>
        <link rel="apple-touch-icon" href="/icon-512.png" />
      </head>
      <body>
        {children}
        <DesignPanel />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              if ('serviceWorker' in navigator) {
                window.addEventListener('load', function() {
                  navigator.serviceWorker.register('/sw.js').then(function(registration) {
                    console.log('ServiceWorker registration successful with scope: ', registration.scope);
                  }, function(err) {
                    console.log('ServiceWorker registration failed: ', err);
                  });
                });
              }
            `,
          }}
        />
      </body>
    </html>
  );
}

