import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketTodMyClaimResponseClaimsPlanned {
  units: number;
  valueCents: number;
}

export function GetVaultMarketTodMyClaimResponseClaimsPlannedFromJSON(json: any): GetVaultMarketTodMyClaimResponseClaimsPlanned {
  return GetVaultMarketTodMyClaimResponseClaimsPlannedFromJSONTyped(json, false);
}

export function GetVaultMarketTodMyClaimResponseClaimsPlannedFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketTodMyClaimResponseClaimsPlanned {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'units': json['units'],
    'valueCents': json['valueCents'],
  };
}

export function GetVaultMarketTodMyClaimResponseClaimsPlannedToJSON(value?: GetVaultMarketTodMyClaimResponseClaimsPlanned | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'units': value.units,
    'valueCents': value.valueCents,
  };
}

