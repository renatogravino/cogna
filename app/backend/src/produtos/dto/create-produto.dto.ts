import { IsNotEmpty, IsNumber, IsString, MaxLength, MinLength } from "class-validator";

export class CreateProdutoDto {
  @IsString()
  @MinLength(3)
  @MaxLength(200)
  name: string;

  @IsNumber({ maxDecimalPlaces: 2 })
  @IsNotEmpty()
  price: number;

  @IsNumber({ maxDecimalPlaces: 0 })
  @IsNotEmpty()
  quantity: number;

  @IsString()
  description?: string;

  @IsString()
  image?: string;
}
