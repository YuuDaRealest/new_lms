import { Injectable } from '@nestjs/common';

@Injectable()
export class IamStrategy {
  // TODO: Implement IAM SailPoint authentication
  async validate(iamToken: string): Promise<any> {
    throw new Error('IAM authentication not implemented');
  }
}

