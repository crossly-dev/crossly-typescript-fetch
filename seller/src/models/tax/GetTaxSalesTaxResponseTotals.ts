import { exists, mapValues } from '../../runtime.ts';
export interface GetTaxSalesTaxResponseTotals {
  saleCount: number;
  notCollectedSaleCount: number;
  mayOweSaleCount: number;
  mayOweGrossCents: number;
  collectedSaleCount: number;
  collectedTaxCents: number;
}

export function GetTaxSalesTaxResponseTotalsFromJSON(json: any): GetTaxSalesTaxResponseTotals {
  return GetTaxSalesTaxResponseTotalsFromJSONTyped(json, false);
}

export function GetTaxSalesTaxResponseTotalsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetTaxSalesTaxResponseTotals {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'saleCount': json['saleCount'],
    'notCollectedSaleCount': json['notCollectedSaleCount'],
    'mayOweSaleCount': json['mayOweSaleCount'],
    'mayOweGrossCents': json['mayOweGrossCents'],
    'collectedSaleCount': json['collectedSaleCount'],
    'collectedTaxCents': json['collectedTaxCents'],
  };
}

export function GetTaxSalesTaxResponseTotalsToJSON(value?: GetTaxSalesTaxResponseTotals | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'saleCount': value.saleCount,
    'notCollectedSaleCount': value.notCollectedSaleCount,
    'mayOweSaleCount': value.mayOweSaleCount,
    'mayOweGrossCents': value.mayOweGrossCents,
    'collectedSaleCount': value.collectedSaleCount,
    'collectedTaxCents': value.collectedTaxCents,
  };
}

