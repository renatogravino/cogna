import ProductInterface from "../interfaces/product-interface";
import { getJwt } from "../shared/cookies-tools";

export default async function ListAllProducts() {
  const token = (await getJwt())?.value;
  const res = await fetch(`${process.env.SERVER_API}/produtos`,
    {
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      next: {
        tags: ['listAllProducts'],
        revalidate: Number(process.env.TIME_TO_CACHE)
      }
    });

  const products: ProductInterface[] = await res.json() || [];
  return products;
}