import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketNavResponseTotalsAdministratorNav {
  cents: number;
  keysPriced: number;
  keys: number;
  label: string;
}

export function GetVaultMarketNavResponseTotalsAdministratorNavFromJSON(json: any): GetVaultMarketNavResponseTotalsAdministratorNav {
  return GetVaultMarketNavResponseTotalsAdministratorNavFromJSONTyped(json, false);
}

export function GetVaultMarketNavResponseTotalsAdministratorNavFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketNavResponseTotalsAdministratorNav {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'cents': json['cents'],
    'keysPriced': json['keysPriced'],
    'keys': json['keys'],
    'label': json['label'],
  };
}

export function GetVaultMarketNavResponseTotalsAdministratorNavToJSON(value?: GetVaultMarketNavResponseTotalsAdministratorNav | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'cents': value.cents,
    'keysPriced': value.keysPriced,
    'keys': value.keys,
    'label': value.label,
  };
}

