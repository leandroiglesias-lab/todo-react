import './globals.css';
import { Providers } from './providers';
import Header from '../src/components/Header';

export const metadata = {
  title: 'Martínez & Associates',
  description: 'Over 20 years protecting your rights with integrity and commitment.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Providers>
          <Header />
          {children}
        </Providers>
      </body>
    </html>
  );
}
