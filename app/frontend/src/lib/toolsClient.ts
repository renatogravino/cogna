'use client'
export default function priceInLocale(price: number | string | undefined, symbol: boolean = true, decimals: number = 2) {

  if (!price)
    price = 0;

  let format: any = {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }

  if (symbol) {
    format.style = "currency"
    format.currency = process.env.MOEDA
  }

  return new Intl.NumberFormat(process.env.LOCALE, format).format(+ price);
}

export function validUuid(uuid: string) {
  const eregUuid = /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/
  return eregUuid.test(uuid);
}

export function parseJwt(token: string | null) {
  if (!token)
    return false;

  return JSON.parse(Buffer.from(token.split('.')[1], 'base64').toString());
}

export function validJwt(token: string | null) {
  if (!token)
    return false;

  const dataToken: any = parseJwt(token);
  if ((1000 * dataToken?.exp) < (new Date()).getTime())
    return false;

  // interessante verificar assinatura aqui também.
  return true;
}

export function wait(milliseconds: number) {
  return new Promise(resolve => {
    setTimeout(resolve, milliseconds);
  });
}