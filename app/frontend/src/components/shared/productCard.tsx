import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

import ProductInterface from "@/lib/interfaces/product-interface";
import priceInLocale from "@/lib/toolsServer";

export default function ProductCard(props: ProductInterface) {
  return (
    <div className="min-w-80 max-w-80 container mt-4">
      <Card >
        <CardHeader>
          <CardTitle>{props.name}</CardTitle>
          <CardDescription>{props.description}</CardDescription>
          <CardAction>
            <a href={"/produto/" + props.id} className="bg-blue-700 hover:bg-blue-800 text-white font-bold py-2 px-4 rounded">detalhes</a>
          </CardAction>
        </CardHeader>
        <CardContent>
          <img src={props.image} className="w-full h-full object-cover rounded-sm" />
        </CardContent>
        <CardFooter>
          <div className="flex flex-row justify-between w-full">
            <div className="font-medium">{priceInLocale(props.price)}</div>
            <div className="font-medium">{priceInLocale(props.quantity, false, 0)} itens</div>
          </div>
        </CardFooter>
      </Card>
    </div>
  );
}