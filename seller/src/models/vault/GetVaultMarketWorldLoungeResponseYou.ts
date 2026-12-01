import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketWorldLoungeResponseYou {
  /**
   * Units the person holds in the vault (stored, listed, received, at the grader).
   */
  units: number;
  /**
   * Their value at marks usable for risk (A/B); units with no reliable mark count 0 here.
   */
  reliableValueCents: number;
}

export function GetVaultMarketWorldLoungeResponseYouFromJSON(json: any): GetVaultMarketWorldLoungeResponseYou {
  return GetVaultMarketWorldLoungeResponseYouFromJSONTyped(json, false);
}

export function GetVaultMarketWorldLoungeResponseYouFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketWorldLoungeResponseYou {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'units': json['units'],
    'reliableValueCents': json['reliableValueCents'],
  };
}

export function GetVaultMarketWorldLoungeResponseYouToJSON(value?: GetVaultMarketWorldLoungeResponseYou | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'units': value.units,
    'reliableValueCents': value.reliableValueCents,
  };
}

