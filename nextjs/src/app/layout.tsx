import "./../styles/globals.css";
import { ReactNode } from "react";

export const metadata = {
  title: "ChaosPro",
  description: "Platform voor neurodivergente denkers – focus, structuur en rust."
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="nl">
      <body className="min-h-dvh bg-base">
        <div className="mx-auto max-w-5xl px-4">{children}</div>
      </body>
    </html>
  );
}
