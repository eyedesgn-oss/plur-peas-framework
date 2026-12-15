import Link from 'next/link';
import { pageMetadata, products } from '../../lib/site.mjs';

export const generateMetadata = () => pageMetadata('catalogue', { title: 'Products | Sample Catalogue' });

export default function Catalogue() {
  return <><h1>Products</h1><ul className="grid">
    {products.map((item) => <li key={item.slug}><h2><Link href={'/catalogue/' + item.slug}>{item.name}</Link></h2>
      <p>{item.description}</p></li>)}
  </ul></>;
}
