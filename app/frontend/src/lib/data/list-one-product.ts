import { validUuid } from '@/lib/toolsServer';
import { redirect } from 'next/navigation';
import ProductInterface from '../interfaces/product-interface';

export default async function ListOneProduct(id: string) {
  if (!id)
    redirect('/404');

  const validId = validUuid(id);

  if (!validId)
    redirect('/404');

  const res = await fetch(`${process.env.SERVER_API}/produtos/${id}`,
    {
      next: {
        revalidate: 0  //sem cache para esta leitura
      }
    })

  if (!res)
    redirect('/404');

  const product: ProductInterface = await res.json();
  return product;
}