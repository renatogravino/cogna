'use server'

import { revalidateTag } from "next/cache";
import ProductInterface from "../interfaces/product-interface";
import { getJwt } from "../shared/cookies-tools";

export default async function updateProduct(id: string, product: ProductInterface) {

  const token = (await getJwt())?.value;
  const res = await fetch(`${process.env.SERVER_API}/produtos/${id}`,

    {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify(product),
      next: {
        revalidate: 0
      }
    })
  const retorno: any = await res.json()
  revalidateTag('listAllProducts');
  if (!retorno?.id) {
    throw new Error('Falha ao salvar no banco de dados');
  }
  return true;
}
