import './globals.css';

export const metadata = {
  title: 'Trimify',
  description: 'Find and book trusted salons in Ghana.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
