import { exists, mapValues } from '../../runtime.ts';
export interface GetBuyerVaultMarketShareBasketResponseMineMembers {
  seriesId: string;
  shares: number;
  weightNowBps: number;
  targetBps: number;
}

export function GetBuyerVaultMarketShareBasketResponseMineMembersFromJSON(json: any): GetBuyerVaultMarketShareBasketResponseMineMembers {
  return GetBuyerVaultMarketShareBasketResponseMineMembersFromJSONTyped(json, false);
}

export function GetBuyerVaultMarketShareBasketResponseMineMembersFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerVaultMarketShareBasketResponseMineMembers {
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

export function GetBuyerVaultMarketShareBasketResponseMineMembersToJSON(value?: GetBuyerVaultMarketShareBasketResponseMineMembers | null): any {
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

