import './globals.css';

export const metadata = {
  title: 'Surena Travels',
  description: 'Surena Travels',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
