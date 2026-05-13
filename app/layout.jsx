import "./globals.css";

export const metadata = {
  title: "롤 탑 카운터 픽 추천",
  description: "개인용 롤 탑 카운터 추천 및 점멸 타이머 웹앱",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
