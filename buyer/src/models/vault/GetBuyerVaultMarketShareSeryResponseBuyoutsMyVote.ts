import { exists, mapValues } from '../../runtime.ts';
export interface GetBuyerVaultMarketShareSeryResponseBuyoutsMyVote {
  shares: number;
  choice?: string | null;
}

export function GetBuyerVaultMarketShareSeryResponseBuyoutsMyVoteFromJSON(json: any): GetBuyerVaultMarketShareSeryResponseBuyoutsMyVote {
  return GetBuyerVaultMarketShareSeryResponseBuyoutsMyVoteFromJSONTyped(json, false);
}

export function GetBuyerVaultMarketShareSeryResponseBuyoutsMyVoteFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerVaultMarketShareSeryResponseBuyoutsMyVote {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'shares': json['shares'],
    'choice': !exists(json, 'choice') ? undefined : json['choice'],
  };
}

export function GetBuyerVaultMarketShareSeryResponseBuyoutsMyVoteToJSON(value?: GetBuyerVaultMarketShareSeryResponseBuyoutsMyVote | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'shares': value.shares,
    'choice': value.choice,
  };
}

