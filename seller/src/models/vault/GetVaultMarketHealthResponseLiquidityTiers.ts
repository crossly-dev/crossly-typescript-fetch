import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketHealthResponseLiquidityTiers {
  tier: GetVaultMarketHealthResponseLiquidityTiersTierEnum;
  label: string;
  explainer: string;
  items: number;
  units: number;
  valueCents: number;
  shareBps: number;
}

export enum GetVaultMarketHealthResponseLiquidityTiersTierEnum {
  C = 'C',
  A = 'A',
  B = 'B',
  D = 'D',
  Unclassified = 'unclassified'
}

export function GetVaultMarketHealthResponseLiquidityTiersFromJSON(json: any): GetVaultMarketHealthResponseLiquidityTiers {
  return GetVaultMarketHealthResponseLiquidityTiersFromJSONTyped(json, false);
}

export function GetVaultMarketHealthResponseLiquidityTiersFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketHealthResponseLiquidityTiers {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'tier': json['tier'],
    'label': json['label'],
    'explainer': json['explainer'],
    'items': json['items'],
    'units': json['units'],
    'valueCents': json['valueCents'],
    'shareBps': json['shareBps'],
  };
}

export function GetVaultMarketHealthResponseLiquidityTiersToJSON(value?: GetVaultMarketHealthResponseLiquidityTiers | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'tier': value.tier,
    'label': value.label,
    'explainer': value.explainer,
    'items': value.items,
    'units': value.units,
    'valueCents': value.valueCents,
    'shareBps': value.shareBps,
  };
}

