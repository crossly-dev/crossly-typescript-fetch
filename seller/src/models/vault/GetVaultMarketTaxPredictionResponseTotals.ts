import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketTaxPredictionResponseTotals {
  positions: number;
  costCents: number;
  feesCents: number;
  payoutCents: number;
  refundCents: number;
  realizedCents: number;
  netCents: number;
}

export function GetVaultMarketTaxPredictionResponseTotalsFromJSON(json: any): GetVaultMarketTaxPredictionResponseTotals {
  return GetVaultMarketTaxPredictionResponseTotalsFromJSONTyped(json, false);
}

export function GetVaultMarketTaxPredictionResponseTotalsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketTaxPredictionResponseTotals {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'positions': json['positions'],
    'costCents': json['costCents'],
    'feesCents': json['feesCents'],
    'payoutCents': json['payoutCents'],
    'refundCents': json['refundCents'],
    'realizedCents': json['realizedCents'],
    'netCents': json['netCents'],
  };
}

export function GetVaultMarketTaxPredictionResponseTotalsToJSON(value?: GetVaultMarketTaxPredictionResponseTotals | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'positions': value.positions,
    'costCents': value.costCents,
    'feesCents': value.feesCents,
    'payoutCents': value.payoutCents,
    'refundCents': value.refundCents,
    'realizedCents': value.realizedCents,
    'netCents': value.netCents,
  };
}

