import Link from 'next/link';
import { pageMetadata } from '../lib/site.mjs';

export const generateMetadata = () => pageMetadata('home', { title: 'Sample Catalogue' });

export default function Home() {
  return <><h1>Sample Catalogue</h1><p>A small website built from fictional catalogue data.</p>
    <Link href="/catalogue">Browse products</Link></>;
}
