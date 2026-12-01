import { exists, mapValues } from '../../runtime.ts';
export interface CreateVaultMarketPoolStakeResponse {
  stakeId: string;
  status: string;
  shares: string;
  valueCents?: number | null;
}

export function CreateVaultMarketPoolStakeResponseFromJSON(json: any): CreateVaultMarketPoolStakeResponse {
  return CreateVaultMarketPoolStakeResponseFromJSONTyped(json, false);
}

export function CreateVaultMarketPoolStakeResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketPoolStakeResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'stakeId': json['stakeId'],
    'status': json['status'],
    'shares': json['shares'],
    'valueCents': !exists(json, 'valueCents') ? undefined : json['valueCents'],
  };
}

export function CreateVaultMarketPoolStakeResponseToJSON(value?: CreateVaultMarketPoolStakeResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'stakeId': value.stakeId,
    'status': value.status,
    'shares': value.shares,
    'valueCents': value.valueCents,
  };
}

