import ListOneProduct from "@/lib/data/list-one-product";
import ProductInterface from "@/lib/interfaces/product-interface";
import priceInLocale from "@/lib/toolsServer";
import { Metadata } from "next";


export const metadata: Metadata = {
  title: "Detalhe do produto",
  description: "Todos os produtos listados",
  "robots": "index, follow",
};


export default async function ProdutosId({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params;

  const product: ProductInterface = await ListOneProduct(id);

  return (
    <div className='flex items-center justify-content h-[93vh] w-[100vw]'>
      <div className='px-4 md:px-0  mx-auto h-min v-min'>

        <div className="flex px-2 md:px-0 flex-col container mx-auto  bg-white rounded-sm border border-gray-300">
          <div className="font-bold text-[2rem] text-center mb-2">{product.name}</div>
          <div className="mt-4 flex mx-auto">
            <img src={product.image} className="w-[50%] max-w-[400px]  mx-auto h-full object-cover rounded-sm" />
          </div>
          <div className='p-4'>
            <div className='mt-2'>
              <b>Descrição:</b> <br />
              <p>{product.description}</p>
            </div>
            <div className='mt-2'>
              <b>Preço:</b> {priceInLocale(product.price)}
            </div>
            <div className='mt-2'>
              <b>Quantidade:</b> {priceInLocale(product.quantity, false, 0)}
            </div>
            <div className='flex justify-center mt-4'>
              <a href="/" className="bg-blue-700 hover:bg-blue-800 text-white font-bold py-2 px-4 rounded">
                Retornar
              </a>
            </div>
          </div>

        </div>

      </div>

    </div>

  );
}
