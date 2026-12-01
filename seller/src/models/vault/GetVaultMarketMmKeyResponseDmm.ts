import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketMmKeyResponseDmm {
  name: string;
  meeting: boolean;
}

export function GetVaultMarketMmKeyResponseDmmFromJSON(json: any): GetVaultMarketMmKeyResponseDmm {
  return GetVaultMarketMmKeyResponseDmmFromJSONTyped(json, false);
}

export function GetVaultMarketMmKeyResponseDmmFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketMmKeyResponseDmm {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': json['name'],
    'meeting': json['meeting'],
  };
}

export function GetVaultMarketMmKeyResponseDmmToJSON(value?: GetVaultMarketMmKeyResponseDmm | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'name': value.name,
    'meeting': value.meeting,
  };
}

