import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldWalletResponseDataCosm {
  available: boolean;
  decimals?: number;
  baseUnits?: string;
}

export function GetWorldWalletResponseDataCosmFromJSON(json: any): GetWorldWalletResponseDataCosm {
  return GetWorldWalletResponseDataCosmFromJSONTyped(json, false);
}

export function GetWorldWalletResponseDataCosmFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldWalletResponseDataCosm {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'available': json['available'],
    'decimals': !exists(json, 'decimals') ? undefined : json['decimals'],
    'baseUnits': !exists(json, 'baseUnits') ? undefined : json['baseUnits'],
  };
}

export function GetWorldWalletResponseDataCosmToJSON(value?: GetWorldWalletResponseDataCosm | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'available': value.available,
    'decimals': value.decimals,
    'baseUnits': value.baseUnits,
  };
}

