import "./globals.css";

export const metadata = {
  title: "Sadat Shafin — Sadat XP Developer Workspace",
  description: "An XP-inspired interactive engineering portfolio combining Core Engineering, GTM Engineering, and a Forward Deployed Engineering mindset.",
  applicationName: "Sadat XP",
  openGraph: {
    title: "Sadat Shafin — Sadat XP Developer Workspace",
    description: "Core Engineering × GTM Engineering · Forward Deployed Engineering mindset",
    type: "website"
  }
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
