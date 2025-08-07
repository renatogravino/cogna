import { Test, TestingModule } from '@nestjs/testing';
import { DescribeErrorService } from './describe-error.service';

describe('DescribeErrorService', () => {
  let service: DescribeErrorService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [DescribeErrorService],
    }).compile();

    service = module.get<DescribeErrorService>(DescribeErrorService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
