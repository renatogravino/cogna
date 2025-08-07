'use server'

import { revalidateTag } from "next/cache";
import ProductInterface from "../interfaces/product-interface";
import { getJwt } from "../shared/cookies-tools";

export default async function createProduct(product: ProductInterface) {

  const token = (await getJwt())?.value;
  const { id, ...productToSave } = product;
  const res = await fetch(`${process.env.SERVER_API}/produtos`,

    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify(productToSave),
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



