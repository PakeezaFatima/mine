import Layout from "@/components/layout";
import "./globals.css";
export const metadata = {
  title: "My Portfolio",
  description: "A modern personal portfolio",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-800">
        <Layout>{children}</Layout>
      </body>
    </html>
  );
}
