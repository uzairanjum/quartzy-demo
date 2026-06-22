import "./globals.css";
import RecaptchaProvider from "@/components/RecaptchaProvider";

export const metadata = {
  title: "Quartzy — The all-in-one platform for the best run labs",
  description:
    "Streamline lab operations, collaboration, and procurement with Quartzy's all-in-one platform. Trusted by 10,000+ organizations.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-white text-ink">
        <RecaptchaProvider>{children}</RecaptchaProvider>
      </body>
    </html>
  );
}
