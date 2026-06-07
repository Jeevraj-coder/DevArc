import "./globals.css";

export const metadata = {
  title: "Devarc",
  description: "Secure Digital Infrastructure"
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
