import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketGradingOrderResponseOrderCosts {
  gradingCents: number;
  handlingCents: number;
  addOnsCents: number;
  totalCents: number;
  paidCents: number;
  refundedCents: number;
  declaredValueCents: number;
}

export function GetVaultMarketGradingOrderResponseOrderCostsFromJSON(json: any): GetVaultMarketGradingOrderResponseOrderCosts {
  return GetVaultMarketGradingOrderResponseOrderCostsFromJSONTyped(json, false);
}

export function GetVaultMarketGradingOrderResponseOrderCostsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketGradingOrderResponseOrderCosts {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'gradingCents': json['gradingCents'],
    'handlingCents': json['handlingCents'],
    'addOnsCents': json['addOnsCents'],
    'totalCents': json['totalCents'],
    'paidCents': json['paidCents'],
    'refundedCents': json['refundedCents'],
    'declaredValueCents': json['declaredValueCents'],
  };
}

export function GetVaultMarketGradingOrderResponseOrderCostsToJSON(value?: GetVaultMarketGradingOrderResponseOrderCosts | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'gradingCents': value.gradingCents,
    'handlingCents': value.handlingCents,
    'addOnsCents': value.addOnsCents,
    'totalCents': value.totalCents,
    'paidCents': value.paidCents,
    'refundedCents': value.refundedCents,
    'declaredValueCents': value.declaredValueCents,
  };
}

