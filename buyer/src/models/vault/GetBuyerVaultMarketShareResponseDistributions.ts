import { exists, mapValues } from '../../runtime.ts';
export interface GetBuyerVaultMarketShareResponseDistributions {
  id: string;
  seriesId: string;
  kind: string;
  shares: number;
  cents: number;
  status: string;
  createdAt: string;
}

export function GetBuyerVaultMarketShareResponseDistributionsFromJSON(json: any): GetBuyerVaultMarketShareResponseDistributions {
  return GetBuyerVaultMarketShareResponseDistributionsFromJSONTyped(json, false);
}

export function GetBuyerVaultMarketShareResponseDistributionsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerVaultMarketShareResponseDistributions {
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

export function GetBuyerVaultMarketShareResponseDistributionsToJSON(value?: GetBuyerVaultMarketShareResponseDistributions | null): any {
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

