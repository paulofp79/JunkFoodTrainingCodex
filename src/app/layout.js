import "./globals.css";

export const metadata = {
  title: "Junk or No",
  description: "Beginner-friendly checker that labels foods as junk or not."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
