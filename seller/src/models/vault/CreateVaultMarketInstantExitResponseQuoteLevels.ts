import { exists, mapValues } from '../../runtime.ts';
export interface CreateVaultMarketInstantExitResponseQuoteLevels {
  priceCents: number;
  units: number;
  dealer: boolean;
}

export function CreateVaultMarketInstantExitResponseQuoteLevelsFromJSON(json: any): CreateVaultMarketInstantExitResponseQuoteLevels {
  return CreateVaultMarketInstantExitResponseQuoteLevelsFromJSONTyped(json, false);
}

export function CreateVaultMarketInstantExitResponseQuoteLevelsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketInstantExitResponseQuoteLevels {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'priceCents': json['priceCents'],
    'units': json['units'],
    'dealer': json['dealer'],
  };
}

export function CreateVaultMarketInstantExitResponseQuoteLevelsToJSON(value?: CreateVaultMarketInstantExitResponseQuoteLevels | null): any {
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

