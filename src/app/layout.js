// Ye file hamare app ka bahari dhabcha (HTML wrapper) set karti hai
import './globals.css'; // Poore project me Tailwind load karne ke liye zaroori hai

export const metadata = {
  title: 'API Playground', // Browser ke tab me jo naam dikhta hai
  description: 'Clean asynchronous API playground execution environment',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-[#121212] antialiased">
        {children} {/* Yahan par hamara page.js wala saara layout fit ho jayega */}
      </body>
    </html>
  );
}