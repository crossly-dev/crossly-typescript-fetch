import { exists, mapValues } from '../../runtime.ts';
export interface CreateVaultMarketPoolStakeUnstakeResponse {
  cooldownUntil: string;
}

export function CreateVaultMarketPoolStakeUnstakeResponseFromJSON(json: any): CreateVaultMarketPoolStakeUnstakeResponse {
  return CreateVaultMarketPoolStakeUnstakeResponseFromJSONTyped(json, false);
}

export function CreateVaultMarketPoolStakeUnstakeResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketPoolStakeUnstakeResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'cooldownUntil': json['cooldownUntil'],
  };
}

export function CreateVaultMarketPoolStakeUnstakeResponseToJSON(value?: CreateVaultMarketPoolStakeUnstakeResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'cooldownUntil': value.cooldownUntil,
  };
}

