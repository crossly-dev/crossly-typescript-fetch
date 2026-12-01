import { exists, mapValues } from '../../runtime.ts';
import {
  GetStorefrontConsignmentConsignorStatementResponseDataConsignor,
  GetStorefrontConsignmentConsignorStatementResponseDataConsignorFromJSON,
  GetStorefrontConsignmentConsignorStatementResponseDataConsignorFromJSONTyped,
  GetStorefrontConsignmentConsignorStatementResponseDataConsignorToJSON,
} from './GetStorefrontConsignmentConsignorStatementResponseDataConsignor.ts';
import {
  GetStorefrontConsignmentConsignorStatementResponseDataLines,
  GetStorefrontConsignmentConsignorStatementResponseDataLinesFromJSON,
  GetStorefrontConsignmentConsignorStatementResponseDataLinesFromJSONTyped,
  GetStorefrontConsignmentConsignorStatementResponseDataLinesToJSON,
} from './GetStorefrontConsignmentConsignorStatementResponseDataLines.ts';

export interface GetStorefrontConsignmentConsignorStatementResponseData {
  consignor: GetStorefrontConsignmentConsignorStatementResponseDataConsignor;
  storeName: string;
  /**
   * YYYY-MM.
   */
  month: string;
  periodStart: string;
  /**
   * Exclusive.
   */
  periodEnd: string;
  openingOwedCents: number;
  lines: Array<GetStorefrontConsignmentConsignorStatementResponseDataLines>;
  salesCents: number;
  shareCents: number;
  buyoutCents: number;
  paidCents: number;
  closingOwedCents: number;
}

export function GetStorefrontConsignmentConsignorStatementResponseDataFromJSON(json: any): GetStorefrontConsignmentConsignorStatementResponseData {
  return GetStorefrontConsignmentConsignorStatementResponseDataFromJSONTyped(json, false);
}

export function GetStorefrontConsignmentConsignorStatementResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetStorefrontConsignmentConsignorStatementResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'consignor': GetStorefrontConsignmentConsignorStatementResponseDataConsignorFromJSON(json['consignor']),
    'storeName': json['storeName'],
    'month': json['month'],
    'periodStart': json['periodStart'],
    'periodEnd': json['periodEnd'],
    'openingOwedCents': json['openingOwedCents'],
    'lines': ((json['lines'] as Array<any>).map(GetStorefrontConsignmentConsignorStatementResponseDataLinesFromJSON)),
    'salesCents': json['salesCents'],
    'shareCents': json['shareCents'],
    'buyoutCents': json['buyoutCents'],
    'paidCents': json['paidCents'],
    'closingOwedCents': json['closingOwedCents'],
  };
}

export function GetStorefrontConsignmentConsignorStatementResponseDataToJSON(value?: GetStorefrontConsignmentConsignorStatementResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'consignor': GetStorefrontConsignmentConsignorStatementResponseDataConsignorToJSON(value.consignor),
    'storeName': value.storeName,
    'month': value.month,
    'periodStart': value.periodStart,
    'periodEnd': value.periodEnd,
    'openingOwedCents': value.openingOwedCents,
    'lines': ((value.lines as Array<any>).map(GetStorefrontConsignmentConsignorStatementResponseDataLinesToJSON)),
    'salesCents': value.salesCents,
    'shareCents': value.shareCents,
    'buyoutCents': value.buyoutCents,
    'paidCents': value.paidCents,
    'closingOwedCents': value.closingOwedCents,
  };
}

