'use server'

import { revalidateTag } from "next/cache";
import UserInterface from "../interfaces/user-interface";
import { getJwt } from "../shared/cookies-tools";

export default async function createProduct(user: UserInterface) {

  const token = (await getJwt())?.value;
  const { id, ...userToSave } = user;
  const res = await fetch(`${process.env.SERVER_API}/users`,

    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify(userToSave),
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



