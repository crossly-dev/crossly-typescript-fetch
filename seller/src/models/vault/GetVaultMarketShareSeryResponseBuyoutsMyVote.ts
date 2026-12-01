import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketShareSeryResponseBuyoutsMyVote {
  shares: number;
  choice?: string | null;
}

export function GetVaultMarketShareSeryResponseBuyoutsMyVoteFromJSON(json: any): GetVaultMarketShareSeryResponseBuyoutsMyVote {
  return GetVaultMarketShareSeryResponseBuyoutsMyVoteFromJSONTyped(json, false);
}

export function GetVaultMarketShareSeryResponseBuyoutsMyVoteFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketShareSeryResponseBuyoutsMyVote {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'shares': json['shares'],
    'choice': !exists(json, 'choice') ? undefined : json['choice'],
  };
}

export function GetVaultMarketShareSeryResponseBuyoutsMyVoteToJSON(value?: GetVaultMarketShareSeryResponseBuyoutsMyVote | null): any {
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

