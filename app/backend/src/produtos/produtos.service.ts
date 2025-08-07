import { BadRequestException, Injectable } from '@nestjs/common';
import { CreateProdutoDto } from './dto/create-produto.dto';
import { UpdateProdutoDto } from './dto/update-produto.dto';
import { PrismaService } from 'src/shared/db/prisma/prisma.service';
import { DescribeErrorService } from 'src/shared/services/describe-error/describe-error.service';

@Injectable()
export class ProdutosService {
  constructor(
    private readonly prismaService: PrismaService,
    private readonly describeErrorService: DescribeErrorService,
  ) { }

  async create(createProdutoDto: CreateProdutoDto) {
    if (!createProdutoDto.name) throw new BadRequestException('Nome não informado.');
    if (!createProdutoDto.price) throw new BadRequestException('Preço não informado.');
    if (!createProdutoDto.quantity) throw new BadRequestException('Quantidade não informada.');
    try {
      createProdutoDto.price = Number(createProdutoDto.price);
      createProdutoDto.quantity = Number(createProdutoDto.quantity);
      const produto = await this.prismaService.produtos.create({
        data: createProdutoDto
      });
      return produto;
    } catch (error) {
      this.describeErrorService.displayError(error, 'Erro ao criar produto.');
    }
  }

  findAll() {
    return this.prismaService
      .produtos
      .findMany({
        orderBy: {
          name: 'asc'
        }
      });
  }

  findOne(id: string) {
    if (!id) throw new BadRequestException('ID não informado.');
    try {
      return this.prismaService.produtos.findUnique({
        where: {
          id
        }
      });
    } catch (error) {
      this.describeErrorService.displayError(error, 'Erro ao buscar produto.');
    }
  }

  async update(id: string, updateProdutoDto: UpdateProdutoDto) {
    if (!id) throw new BadRequestException('ID não informado.');
    const produto = await this.findOne(id);
    if (!produto) throw new BadRequestException('Produto não encontrado.');
    if (updateProdutoDto.price) {
      updateProdutoDto.price = Number(updateProdutoDto.price);
    }
    if (updateProdutoDto.quantity) {
      updateProdutoDto.quantity = Number(updateProdutoDto.quantity);
    }
    try {
      const UpdateProduct = await this.prismaService.produtos.update({
        where: {
          id
        },
        data: updateProdutoDto
      });
      return UpdateProduct;
    } catch (error) {
      this.describeErrorService.displayError(error, 'Erro ao atualizar produto.');
    }
  }

  async remove(id: string) {
    if (!id) throw new BadRequestException('ID não informado.');
    const produto = await this.findOne(id);
    if (!produto) throw new BadRequestException('Produto não encontrado.');

    try {
      return this.prismaService.produtos.delete({
        where: {
          id
        }
      });
    } catch (error) {
      this.describeErrorService.displayError(error, 'Erro ao remover produto.');
    }
  }
}
