import { exists, mapValues } from '../../runtime.ts';
import {
  GetFundingStatementResponseDataOneOf1StatementMovements,
  GetFundingStatementResponseDataOneOf1StatementMovementsFromJSON,
  GetFundingStatementResponseDataOneOf1StatementMovementsFromJSONTyped,
  GetFundingStatementResponseDataOneOf1StatementMovementsToJSON,
} from './GetFundingStatementResponseDataOneOf1StatementMovements.ts';

export interface GetFundingStatementResponseDataOneOf1Statement {
  month: string;
  periodStart: string;
  periodEnd: string;
  openingBalanceCents: number;
  drawsCents: number;
  interestCents: number;
  paymentsCents: number;
  creditsCents: number;
  closingBalanceCents: number;
  movements: Array<GetFundingStatementResponseDataOneOf1StatementMovements>;
}

export function GetFundingStatementResponseDataOneOf1StatementFromJSON(json: any): GetFundingStatementResponseDataOneOf1Statement {
  return GetFundingStatementResponseDataOneOf1StatementFromJSONTyped(json, false);
}

export function GetFundingStatementResponseDataOneOf1StatementFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetFundingStatementResponseDataOneOf1Statement {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'month': json['month'],
    'periodStart': json['periodStart'],
    'periodEnd': json['periodEnd'],
    'openingBalanceCents': json['openingBalanceCents'],
    'drawsCents': json['drawsCents'],
    'interestCents': json['interestCents'],
    'paymentsCents': json['paymentsCents'],
    'creditsCents': json['creditsCents'],
    'closingBalanceCents': json['closingBalanceCents'],
    'movements': ((json['movements'] as Array<any>).map(GetFundingStatementResponseDataOneOf1StatementMovementsFromJSON)),
  };
}

export function GetFundingStatementResponseDataOneOf1StatementToJSON(value?: GetFundingStatementResponseDataOneOf1Statement | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'month': value.month,
    'periodStart': value.periodStart,
    'periodEnd': value.periodEnd,
    'openingBalanceCents': value.openingBalanceCents,
    'drawsCents': value.drawsCents,
    'interestCents': value.interestCents,
    'paymentsCents': value.paymentsCents,
    'creditsCents': value.creditsCents,
    'closingBalanceCents': value.closingBalanceCents,
    'movements': ((value.movements as Array<any>).map(GetFundingStatementResponseDataOneOf1StatementMovementsToJSON)),
  };
}

