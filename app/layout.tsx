import type { Metadata } from "next";
import "./globals.css";
import Script from "next/script";

// Module deploy that serves /embed.js. NEXT_PUBLIC_AI_CHAT_SRC overrides it for a local run
// (for example http://localhost:3001/embed.js). The origin of this site must be listed in
// the module's WEB_ALLOWED_ORIGINS, or the widget posts nothing.
const AI_CHAT_SRC =
  process.env.NEXT_PUBLIC_AI_CHAT_SRC ?? "https://chat.zaiko.by/embed.js";
const AI_CHAT_WIDGET_KEY = process.env.AI_CHAT_WIDGET_KEY ?? "-";
console.log('AI_CHAT_WIDGET_KEY', AI_CHAT_WIDGET_KEY)
export const metadata: Metadata = {
  title: "LLM Stream Demo",
  description: "Мини-приложение: запрос к дешёвой LLM со стримингом ответа.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru">
      <body>
        {children}
        <Script id="ai-chat-embed"
          src={AI_CHAT_SRC}
          data-tenant={AI_CHAT_WIDGET_KEY}
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
