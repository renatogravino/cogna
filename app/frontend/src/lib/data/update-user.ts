'use server'

import { revalidateTag } from "next/cache";
import UsertInterface from "../interfaces/user-interface";
import { getJwt } from "../shared/cookies-tools";

export default async function updateUser(id: string, user: UsertInterface) {

  const token = (await getJwt())?.value;
  const res = await fetch(`${process.env.SERVER_API}/users/${id}`,

    {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify(user),
      next: {
        revalidate: 0
      }
    })
  const retorno: any = await res.json()
  revalidateTag('listAllUsers');
  if (!retorno?.id) {
    throw new Error('Falha ao salvar no banco de dados');
  }
  return true;
}
