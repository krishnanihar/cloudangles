export const metadata = {
  title: 'Kōhi Roasters — Design Case Study',
  description: 'Catalog browsing & ordering experience. Case study by Krishna Nihar.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, padding: 0 }}>{children}</body>
    </html>
  );
}
