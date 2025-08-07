'use server'

import { revalidateTag } from "next/cache";
import { getJwt } from "../cookies-tools";

export default async function deleteProduct(id: string) {
  const token = (await getJwt())?.value;

  const res = await fetch(`${process.env.SERVER_API}/produtos/${id}`, {
    method: 'DELETE',
    headers: {
      'Authorization': `Bearer ${token}`,
    },
  });

  if (!res.ok) {
    throw new Error('Falha ao excluir o produto');
  }

  revalidateTag('listAllProducts');
  return true;
}