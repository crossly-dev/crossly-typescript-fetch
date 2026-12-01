import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketShareMeResponseDistributions {
  id: string;
  seriesId: string;
  kind: string;
  shares: number;
  cents: number;
  status: string;
  createdAt: string;
}

export function GetVaultMarketShareMeResponseDistributionsFromJSON(json: any): GetVaultMarketShareMeResponseDistributions {
  return GetVaultMarketShareMeResponseDistributionsFromJSONTyped(json, false);
}

export function GetVaultMarketShareMeResponseDistributionsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketShareMeResponseDistributions {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'seriesId': json['seriesId'],
    'kind': json['kind'],
    'shares': json['shares'],
    'cents': json['cents'],
    'status': json['status'],
    'createdAt': json['createdAt'],
  };
}

export function GetVaultMarketShareMeResponseDistributionsToJSON(value?: GetVaultMarketShareMeResponseDistributions | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'seriesId': value.seriesId,
    'kind': value.kind,
    'shares': value.shares,
    'cents': value.cents,
    'status': value.status,
    'createdAt': value.createdAt,
  };
}

