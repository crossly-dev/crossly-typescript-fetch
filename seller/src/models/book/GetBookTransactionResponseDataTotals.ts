import { exists, mapValues } from '../../runtime.ts';
/**
 * Sums over every matching row, not just this page.
 */
export interface GetBookTransactionResponseDataTotals {
  grossCents: number;
  refundedCents: number;
  feeCents: number;
  cogsCents: number;
  netCents: number;
}

export function GetBookTransactionResponseDataTotalsFromJSON(json: any): GetBookTransactionResponseDataTotals {
  return GetBookTransactionResponseDataTotalsFromJSONTyped(json, false);
}

export function GetBookTransactionResponseDataTotalsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBookTransactionResponseDataTotals {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'grossCents': json['grossCents'],
    'refundedCents': json['refundedCents'],
    'feeCents': json['feeCents'],
    'cogsCents': json['cogsCents'],
    'netCents': json['netCents'],
  };
}

export function GetBookTransactionResponseDataTotalsToJSON(value?: GetBookTransactionResponseDataTotals | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'grossCents': value.grossCents,
    'refundedCents': value.refundedCents,
    'feeCents': value.feeCents,
    'cogsCents': value.cogsCents,
    'netCents': value.netCents,
  };
}

