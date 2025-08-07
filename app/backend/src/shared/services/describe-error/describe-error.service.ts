
// Nesta aqui pedi para a IA me ajudar e descrever o erro com mais detalhes em cima do código de erros (começando a aprender)
import { BadRequestException, Injectable, Logger } from '@nestjs/common';
import { PrismaClientKnownRequestError } from '@prisma/client/runtime/library';

@Injectable()
export class DescribeErrorService {
  displayError(error: any, message: string = 'Falied to process request.') {
    Logger.error(error);
    if (error instanceof PrismaClientKnownRequestError) {
      switch (error.code) {
        case 'P2000':
          throw new BadRequestException('The provided value for the column is too long for the column type.');
          break;
        case 'P2001':
          throw new BadRequestException('The record searched for in the where condition does not exist.');
          break;
        case 'P2002':
          throw new BadRequestException('Unique constraint failed on the fields: ' + error.meta?.target);
          break;
        case 'P2003':
          throw new BadRequestException('Foreign key constraint failed on field: ' + error.meta?.field_name);
          break;
        case 'P2004':
          throw new BadRequestException('A constraint failed on the database: ' + error.meta?.database_error);
          break;
        case 'P2005':
          throw new BadRequestException('The value ' + error.meta?.field_value + ' stored in the database for the field ' + error.meta?.field_name + ' is invalid for the type ' + error.meta?.field_type);
          break;
        case 'P2006':
          throw new BadRequestException('The provided value ' + error.meta?.field_value + ' for ' + error.meta?.model_name + ' field ' + error.meta?.field_name + ' is not valid.');
          break;
        case 'P2007':
          throw new BadRequestException('Validation error of a query: ' + error.meta?.query_validation_error);
          break;
        case 'P2008':
          throw new BadRequestException('Failed to parse the query: ' + error.meta?.query_parsing_error);
          break;
        case 'P2009':
          throw new BadRequestException('Failed to validate the query: ' + error.meta?.query_validation_error);
          break;
        case 'P2010':
          throw new BadRequestException('Raw query failed. Details: ' + error.meta
            ?.raw_query_error);
          break;
        case 'P2011':
          throw new BadRequestException('Null constraint violation on the fields: ' + error.meta?.column_name);
          break;
        case 'P2012':
          throw new BadRequestException('Missing a required value at ' + error.meta?.path + ' in the input object.');
          break;
        case 'P2013':
          throw new BadRequestException('Missing the required argument ' + error.meta?.argument_name + ' for ' + error.meta?.operation_name + ' on ' + error.meta?.model_name + '.');
          break;
        case 'P2014':
          throw new BadRequestException('The change you are trying to make requires a record that is connected by a required relation ' + error.meta?.relation_name + ' to be present.');
          break;
        case 'P2015':
          throw new BadRequestException('A related record could not be found. ' + error.meta?.details);
          break;
        case 'P2016':
          throw new BadRequestException('Query interpretation error. ' + error.meta?.details);
          break;
        case 'P2017':
          throw new BadRequestException('The records for relation ' + error.meta?.relation_name + ' between the ' + error.meta?.parent_name + ' and ' + error.meta?.child_name + ' models are not connected.');
          break;
        case 'P2018':
          throw new BadRequestException('The required connected records were not found. ' + error.meta?.details);
          break;
        case 'P2019':
          throw new BadRequestException('Input error. ' + error.meta?.details);
          break;
        case 'P2020':
          throw new BadRequestException('Value out of range for the type. ' + error.meta?.details);
          break;
        case 'P2021':
          throw new BadRequestException('The client has a faulty setup. ' + error.meta?.details);
          break;
        case 'P2022':
          throw new BadRequestException('A foreign key constraint failed on the database. ' + error.meta?.details);
          break;
        case 'P2023':
          throw new BadRequestException('The provided value is not valid for the column type. ' + error.meta?.details);
          break;
        case 'P2024':
          throw new BadRequestException('Timed out fetching a new connection from the connection pool. ' + error.meta?.details);
          break;
        case 'P2025':
          throw new BadRequestException('An operation failed because it depends on one or more records that were required but not found. ' + error.meta?.cause);
          break;
        case 'P2026':
          throw new BadRequestException('The current database provider doesn\'t support a feature that the query is using. ' + error.meta?.details);
          break;
        case 'P2027':
          throw new BadRequestException('Multiple errors occurred on the database during a transaction. ' + error.meta?.details);
          break;
        case 'P2028':
          throw new BadRequestException('Transaction API error. ' + error.meta?.details);
          break;
        default:
          throw new BadRequestException(message);
      }
    } else {
      throw new BadRequestException(message);
    }
  }
}