import UserInterface from "../interfaces/user-interface";
import { getJwt } from "../shared/cookies-tools";

export default async function ListAllUsers() {
  const token = (await getJwt())?.value;
  const res = await fetch(`${process.env.SERVER_API}/users`,
    {
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      next: {
        tags: ['listAllUsers'],
        revalidate: Number(process.env.TIME_TO_CACHE)
      }
    });

  const users: UserInterface[] = (await res.json()) || [];
  return users;
}