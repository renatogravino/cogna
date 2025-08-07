import { Module } from '@nestjs/common';
import { ProdutosService } from './produtos.service';
import { ProdutosController } from './produtos.controller';
import { PrismaService } from 'src/shared/db/prisma/prisma.service';
import { DescribeErrorService } from 'src/shared/services/describe-error/describe-error.service';

@Module({
  controllers: [ProdutosController],
  providers: [ProdutosService, PrismaService, DescribeErrorService],
})
export class ProdutosModule { }
