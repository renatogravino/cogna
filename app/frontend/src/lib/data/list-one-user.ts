import { validUuid } from '@/lib/toolsServer';
import { redirect } from 'next/navigation';
import UserInterface from '../interfaces/user-interface';

export default async function ListOneUser(id: string) {
  if (!id)
    redirect('/404');

  const validId = validUuid(id);

  if (!validId)
    redirect('/404');

  const res = await fetch(`${process.env.SERVER_API}/users/${id}`,
    {
      next: {
        revalidate: 0  //sem cache para esta leitura
      }
    })

  if (!res)
    redirect('/404');

  const product: UserInterface = await res.json();
  return product;
}