import { Injectable } from '@nestjs/common';
import { randomBytes, scrypt as _scrypt } from 'crypto';
import { promisify } from 'util';

const scrypt = promisify(_scrypt);


@Injectable()
export class ToolsService {
  async encrypt(pwd: string) {
    const salt = randomBytes(8).toString('hex');
    const hash = await scrypt(pwd, salt, 32) as Buffer;
    return salt + '.' + hash.toString('hex');
  }

  async compareEncypt(password, encryptedPassword) {
    const [salt, storedHash] = encryptedPassword.split('.');
    const hash = await scrypt(password, salt, 32) as Buffer;
    return storedHash == hash.toString('hex')
  }

  removePassword(user: any) {
    delete user.password;
    return user;
  }
}

