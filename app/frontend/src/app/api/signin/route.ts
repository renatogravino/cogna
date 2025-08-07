import SigninUserInterface from '@/lib/interfaces/signin-user-interface';
import { parseJwt } from '@/lib/toolsServer';
import { cookies } from 'next/headers';
import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  const data: SigninUserInterface = await request.json();
  if (!data?.email) {
    return NextResponse.json({
      success: false,
      data: {
        message: "Campo email vazio."
      }
    }, { status: 200 });
  }

  if (!data?.password) {
    return NextResponse.json({
      success: false,
      data: {
        message: "Campo password vazio."
      }
    }, { status: 200 });
  }

  let fetchResponse: any;
  try {
    const res = await fetch(`${process.env.SERVER_API}/users/signin`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
        next: {
          revalidate: 0
        }
      })

    // usar  res.ok aqui para conferir status diferentes de 200~209
    fetchResponse = await res.json()
    if (!fetchResponse?.success) {
      return NextResponse.json(fetchResponse, { status: 200 });
    }
  } catch (error) {
    console.error((error as Error)?.message);
    console.log("Erro no signin-user.ts");
    console.log(error);
    return NextResponse.json({ success: false, data: { message: "erro try/catch no route.ts" } }, { status: 200 });
  }

  if (!fetchResponse?.success) { // falhou
    return NextResponse.json(fetchResponse, { status: 200 });
  }

  const dataToken = await parseJwt(fetchResponse?.data?.accessToken);
  const cookiesStore = await cookies()
  cookiesStore.set('token', fetchResponse?.data?.accessToken, { expires: dataToken?.expires })

  return NextResponse.json(fetchResponse);

}