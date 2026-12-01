import { exists, mapValues } from '../../runtime.ts';
export interface ListVaultMarketPaperLeaderboardItem {
  rank: number;
  displayName: string;
  returnBps: number;
  fills: number;
  resetInWeek: boolean;
  you: boolean;
}

export function ListVaultMarketPaperLeaderboardItemFromJSON(json: any): ListVaultMarketPaperLeaderboardItem {
  return ListVaultMarketPaperLeaderboardItemFromJSONTyped(json, false);
}

export function ListVaultMarketPaperLeaderboardItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketPaperLeaderboardItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'rank': json['rank'],
    'displayName': json['displayName'],
    'returnBps': json['returnBps'],
    'fills': json['fills'],
    'resetInWeek': json['resetInWeek'],
    'you': json['you'],
  };
}

export function ListVaultMarketPaperLeaderboardItemToJSON(value?: ListVaultMarketPaperLeaderboardItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'rank': value.rank,
    'displayName': value.displayName,
    'returnBps': value.returnBps,
    'fills': value.fills,
    'resetInWeek': value.resetInWeek,
    'you': value.you,
  };
}

