import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { hostedApk } from '../../lib/apk';

/** What installed apps read to find out about a new version. Its address and fields are built into them: do not change. */
export async function getStaticPaths() {
  const products = await getCollection('products', ({ data }) => data.hosted);
  return products.map(({ id }) => ({ params: { app: id } }));
}

export const GET: APIRoute = ({ params }) => Response.json(hostedApk(params.app!));
