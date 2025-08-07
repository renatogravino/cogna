import ActionsProdutosButtons from "@/components/shared/actions/actions-produtos-buttons";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import ListAllProducts from "@/lib/data/list-all-products";
import ProductInterface from "@/lib/interfaces/product-interface";
import priceInLocale from "@/lib/toolsServer";
import Link from "next/link";

export default async function ListarProdutos() {
  const products: ProductInterface[] = await ListAllProducts();

  return (
    <div className="container px-2 md:px-0 mt-4 mx-auto">
      <div className="flex flex-row justify-between">
        <div className="font-bold text-[2rem] text-center mb-2">
          Lista de produtos
        </div>
        <div>
          <Link
            href="/novoproduto"
            className="bg-blue-700 hover:bg-blue-800 text-white font-bold py-2 px-4 rounded"
          >
            Novo
          </Link>
        </div>
      </div>

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="font-semibold">Nome</TableHead>
            <TableHead className="text-right">Preço</TableHead>
            <TableHead className="text-right hidden sm:block">
              Quantidade
            </TableHead>
            <TableHead className="text-right">Ações</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {products.map((product: any) => (
            <TableRow key={product.id}>
              <TableCell className="font-medium">{product.name}</TableCell>
              <TableCell className="text-right">
                {priceInLocale(product.price)}
              </TableCell>
              <TableCell className="text-right hidden sm:block">
                {priceInLocale(product.quantity, false, 0)}
              </TableCell>
              <TableCell className="text-right">
                <ActionsProdutosButtons id={product.id!} />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
