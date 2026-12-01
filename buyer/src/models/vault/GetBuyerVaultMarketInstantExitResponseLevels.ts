import { exists, mapValues } from '../../runtime.ts';
export interface GetBuyerVaultMarketInstantExitResponseLevels {
  priceCents: number;
  units: number;
  dealer: boolean;
}

export function GetBuyerVaultMarketInstantExitResponseLevelsFromJSON(json: any): GetBuyerVaultMarketInstantExitResponseLevels {
  return GetBuyerVaultMarketInstantExitResponseLevelsFromJSONTyped(json, false);
}

export function GetBuyerVaultMarketInstantExitResponseLevelsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerVaultMarketInstantExitResponseLevels {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'priceCents': json['priceCents'],
    'units': json['units'],
    'dealer': json['dealer'],
  };
}

export function GetBuyerVaultMarketInstantExitResponseLevelsToJSON(value?: GetBuyerVaultMarketInstantExitResponseLevels | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'priceCents': value.priceCents,
    'units': value.units,
    'dealer': value.dealer,
  };
}

