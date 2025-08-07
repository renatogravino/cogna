import { BadRequestException, Injectable, Logger, UseGuards } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { PrismaService } from 'src/shared/db/prisma/prisma.service';
import { DescribeErrorService } from 'src/shared/services/describe-error/describe-error.service';
import { ToolsService } from 'src/shared/services/tools/tools.service';
import { ConfigService } from '@nestjs/config';
import SignInterface from 'src/shared/interfaces/sign.interface';
import { JwtService } from '@nestjs/jwt';
import { AuthGuard } from '@nestjs/passport';


@Injectable()
export class UsersService {
  constructor(
    private readonly prismaService: PrismaService,
    private readonly describeErrorService: DescribeErrorService,
    private readonly toolsService: ToolsService,
    private readonly configService: ConfigService,
    private jwtService: JwtService
  ) {
  }

  async create(createUserDto: CreateUserDto) {
    if (createUserDto.password !== createUserDto.confirmPassword)
      throw new BadRequestException('As senhas não conferem.');


    let data: CreateUserDto = createUserDto;
    delete data.confirmPassword;

    const minimum_password = this.configService.get<number>('MINIMUM_LENGTH_PASSWORD') ?? 8;
    Logger.log(`Tamanho minimo da senha: ${minimum_password}`);
    if (data.password.length < minimum_password)
      throw new BadRequestException(`A senha deve ter no mínimo ${minimum_password} caracteres.`);

    let user = await this.findByEmail(data.email);
    if (user) throw new BadRequestException('Email já cadastrado.');

    data.password = await this.toolsService.encrypt(data.password);

    try {
      user = await this.prismaService.users.create({
        data: createUserDto
      });
      return this.toolsService.removePassword(user);
    } catch (error) {
      this.describeErrorService.displayError(error, 'Erro ao criar Usuário.');
    }
  }

  async findAll() {
    let users = await this.prismaService.users.findMany();
    return users.map(user => this.toolsService.removePassword(user));
  }

  async findOne(id: string) {
    try {
      let user = await this.prismaService.users.findUnique({
        where: {
          id
        }
      });
      return this.toolsService.removePassword(user);
    } catch (error) {
      this.describeErrorService.displayError(error, 'Erro ao buscar Usuário.');
    }
  }

  findByEmail(email: string, removePassword = true) {
    if (!email) throw new BadRequestException('Email não informado.');
    try {
      const user = this.prismaService.users.findUnique({
        where: {
          email
        }
      });
      if (!user) return null;
      if (removePassword)
        return this.toolsService.removePassword(user);

      return user;
    } catch (error) {
      this.describeErrorService.displayError(error, 'Erro ao buscar email.');
    }
  }

  async update(id: string, updateUserDto: UpdateUserDto) {
    const user = await this.findOne(id);
    if (!user) throw new BadRequestException('Usuário não encontrado.');
    if (updateUserDto.email) {
      const userEmail = await this.findByEmail(updateUserDto.email);
      if (userEmail && userEmail.id !== id) throw new BadRequestException('Email já cadastrado.');
    }
    if (updateUserDto.password) {
      if (updateUserDto.password !== updateUserDto.confirmPassword)
        throw new BadRequestException('As senhas não conferem.');
      updateUserDto.password = await this.toolsService.encrypt(updateUserDto.password);
      delete updateUserDto.confirmPassword;
    } else {
      delete updateUserDto.password;
      delete updateUserDto.confirmPassword;
    }
    try {
      const updateUser = await this.prismaService.users.update({
        where: {
          id
        },
        data: updateUserDto
      });
      return this.toolsService.removePassword(updateUser);
    } catch (error) {
      this.describeErrorService.displayError(error, 'Erro ao atualizar Usuário.');
    }
  }

  async remove(id: string) {
    if (!id) throw new BadRequestException('ID não informado.');
    let user = await this.findOne(id);
    if (!user) throw new BadRequestException('Usuário não encontrado.');
    try {
      return this.prismaService.users.delete({
        where: {
          id
        }
      });
    } catch (error) {
      this.describeErrorService.displayError(error, 'Erro ao remover Usuário.');
    }
  }


  async signIn(data: SignInterface) {
    if (!data.email || !data.password) {
      return {
        success: false,
        data: {
          message: 'Email ou senha inválida.'
        }
      }
    }

    const user = await this.findByEmail(data.email, false);
    if (!user) {
      return {
        success: false,
        data: {
          message: 'Email ou senha inválida.'
        }
      }
    }

    if (!data.password) {
      return {
        success: false,
        data: {
          message: 'Email ou senha inválida.'
        }
      }
    }

    if (!await this.toolsService.compareEncypt(data.password, user.password)) {
      return {
        success: false,
        data: {
          message: 'Email ou senha inválida.'
        }
      }
    }

    const payload = {
      email: user.email,
      sub: user.id,
    };

    return {
      success: true,
      data: {
        accessToken: this.jwtService.sign(payload)
      }
    }
  }

}
