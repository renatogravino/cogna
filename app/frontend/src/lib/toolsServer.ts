'use server'
export default async function priceInLocale(price: number | string | undefined, symbol: boolean = true, decimals: number = 2) {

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

export async function validUuid(uuid: string) {
  const eregUuid = /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/
  return eregUuid.test(uuid);
}

export async function parseJwt(token: string | null) {
  if (!token)
    return false;

  let retorno = JSON.parse(Buffer.from(token.split('.')[1], 'base64').toString());
  retorno.expires = 1000 * retorno.exp;

  return retorno;
}

export async function validJwt(token: string | null) {
  if (!token)
    return false;

  const dataToken: any = await parseJwt(token);
  if ((1000 * dataToken?.exp) < (new Date()).getTime())
    return false;

  return true;
}
