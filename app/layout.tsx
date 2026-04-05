import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Narang Automated Agency',
  description: 'Your Business, Powered by AI.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        {children}
        {/* Inject the compiled UI Widget bundle */}
        <script src="/chatbot-widget.js" data-bot-id="demo-bot" defer></script>
      </body>
    </html>
  );
}
