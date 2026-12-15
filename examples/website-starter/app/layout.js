import Link from 'next/link';
import './style.css';

export default function Layout({ children }) {
  return <html lang="en"><body>
    <a className="skip" href="#content">Skip to content</a>
    <header className="wrap"><nav aria-label="Main"><Link href="/">Home</Link><Link href="/catalogue">Catalogue</Link></nav></header>
    <main id="content" className="wrap">{children}</main>
    <footer className="wrap">Synthetic example. No orders or personal data collected.</footer>
  </body></html>;
}
