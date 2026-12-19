import type { Metadata } from "next";
import "./globals.css";
import Script from "next/script";

// Module deploy that serves /embed.js. NEXT_PUBLIC_AI_CHAT_SRC overrides it for a local run
// (for example http://localhost:3001/embed.js). The origin of this site must be listed in
// the module's WEB_ALLOWED_ORIGINS, or the widget posts nothing.
const AI_CHAT_SRC =
  process.env.NEXT_PUBLIC_AI_CHAT_SRC ?? "https://chat.zaiko.by/embed.js";
const AI_CHAT_WIDGET_KEY = process.env.AI_CHAT_WIDGET_KEY ?? "https://chat.zaiko.by/embed.js";
export const metadata: Metadata = {
  title: "LLM Stream Demo",
  description: "Мини-приложение: запрос к дешёвой LLM со стримингом ответа.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru">
      <body>
        {children}
        <Script id="ai-chat-embed" src={AI_CHAT_SRC}
          data-tenant={AI_CHAT_WIDGET_KEY}
          strategy="afterInteractive" />
        <Script id="tawk-to-widget"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              var Tawk_API=Tawk_API||{}, Tawk_LoadStart=new Date();
              (function(){
                var s1=document.createElement("script"),s0=document.getElementsByTagName("script")[0];
                s1.async=true;
                s1.src='https://embed.tawk.to/6af96e77c973333c46df099f/1k7f5f0kb';
                s1.charset='UTF-8';
                s1.setAttribute('crossorigin','*');
                s0.parentNode.insertBefore(s1,s0);
              })();
            `,
          }}
        />
      </body>
    </html>
  );
}
