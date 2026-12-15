import { products } from '../../../../lib/site.mjs';
export const dynamic = 'force-static';
export function GET() { return Response.json({ version: '1', products }); }
