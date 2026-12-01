import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketShareBasketResponseMineMembers {
  seriesId: string;
  shares: number;
  weightNowBps: number;
  targetBps: number;
}

export function GetVaultMarketShareBasketResponseMineMembersFromJSON(json: any): GetVaultMarketShareBasketResponseMineMembers {
  return GetVaultMarketShareBasketResponseMineMembersFromJSONTyped(json, false);
}

export function GetVaultMarketShareBasketResponseMineMembersFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketShareBasketResponseMineMembers {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'seriesId': json['seriesId'],
    'shares': json['shares'],
    'weightNowBps': json['weightNowBps'],
    'targetBps': json['targetBps'],
  };
}

export function GetVaultMarketShareBasketResponseMineMembersToJSON(value?: GetVaultMarketShareBasketResponseMineMembers | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'seriesId': value.seriesId,
    'shares': value.shares,
    'weightNowBps': value.weightNowBps,
    'targetBps': value.targetBps,
  };
}

