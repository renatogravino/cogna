import { Module } from '@nestjs/common';
import { ProdutosModule } from './produtos/produtos.module';
import { PrismaService } from './shared/db/prisma/prisma.service';
import { UsersModule } from './users/users.module';
import { ConfigModule } from '@nestjs/config';
import { DescribeErrorService } from './shared/services/describe-error/describe-error.service';
import { ToolsService } from './shared/services/tools/tools.service';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    ProdutosModule,
    UsersModule,
  ],
  controllers: [],
  providers: [
    PrismaService,
    DescribeErrorService,
    ToolsService
  ],
})
export class AppModule { }
