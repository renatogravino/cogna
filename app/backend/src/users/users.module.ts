import { Module } from '@nestjs/common';
import { UsersService } from './users.service';
import { UsersController } from './users.controller';
import { PrismaService } from 'src/shared/db/prisma/prisma.service';
import { DescribeErrorService } from 'src/shared/services/describe-error/describe-error.service';
import { ToolsService } from 'src/shared/services/tools/tools.service';
import { JwtModule } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { PassportModule } from '@nestjs/passport';
import { JwtStrategy } from 'src/shared/strategies/jwt.strategy';

@Module({
  imports: [JwtModule.registerAsync({
    inject: [ConfigService],
    useFactory: (configService: ConfigService) => ({
      secret: configService.getOrThrow('JWT_SECRET'),
      signOptions: { expiresIn: '1d' },
    })
  }),
  PassportModule.register({ defaultStrategy: 'jwt' }),
  ],
  controllers: [UsersController],
  providers: [
    UsersService,
    PrismaService,
    DescribeErrorService,
    ToolsService,
    JwtStrategy
  ],
})

export class UsersModule { }
