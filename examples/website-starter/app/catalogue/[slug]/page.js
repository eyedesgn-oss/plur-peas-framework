import Link from 'next/link';
import { notFound } from 'next/navigation';
import { findProduct, pageMetadata, products } from '../../../lib/site.mjs';

export const dynamicParams = false;
export const generateStaticParams = () => products.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const item = findProduct(slug);
  if (!item) notFound();
  return pageMetadata(slug, { title: item.name + ' | Sample Catalogue', description: item.description });
}

export default async function Product({ params }) {
  const item = findProduct((await params).slug);
  if (!item) notFound();
  return <><h1>{item.name}</h1><p>{item.description}</p><Link href="/catalogue">Back to products</Link></>;
}
