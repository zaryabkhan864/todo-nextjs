import './globals.css';
import StoreProvider from './StoreProvider';

export const metadata = {
  title: 'Todo | Next.js + Redux',
  description: 'Simple task manager built with Next.js, Redux Toolkit, Express and MongoDB',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-slate-100 text-slate-800 antialiased">
        <StoreProvider>{children}</StoreProvider>
      </body>
    </html>
  );
}
