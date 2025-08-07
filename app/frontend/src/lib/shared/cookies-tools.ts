'use server'

import { cookies } from 'next/headers';

export async function isLogged() {
  const cookiesStore = await cookies();
  return !!cookiesStore.get("token");
}

export async function getJwt() {
  const cookiesStore = await cookies();
  return cookiesStore.get("token");
}
