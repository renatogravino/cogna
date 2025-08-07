'use server'

import { revalidateTag } from "next/cache";
import { getJwt } from "../cookies-tools";

export default async function deleteUser(id: string) {
  const token = (await getJwt())?.value;

  const res = await fetch(`${process.env.SERVER_API}/users/${id}`, {
    method: 'DELETE',
    headers: {
      'Authorization': `Bearer ${token}`,
    },
  });

  if (!res.ok) {
    throw new Error('Falha ao excluir o usuário.');
  }

  revalidateTag('listAllUsers');
  return true;
}