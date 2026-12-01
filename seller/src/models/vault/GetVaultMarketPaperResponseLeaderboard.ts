import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketPaperResponseLeaderboard {
  optIn: boolean;
  displayName?: string | null;
}

export function GetVaultMarketPaperResponseLeaderboardFromJSON(json: any): GetVaultMarketPaperResponseLeaderboard {
  return GetVaultMarketPaperResponseLeaderboardFromJSONTyped(json, false);
}

export function GetVaultMarketPaperResponseLeaderboardFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketPaperResponseLeaderboard {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'optIn': json['optIn'],
    'displayName': !exists(json, 'displayName') ? undefined : json['displayName'],
  };
}

export function GetVaultMarketPaperResponseLeaderboardToJSON(value?: GetVaultMarketPaperResponseLeaderboard | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'optIn': value.optIn,
    'displayName': value.displayName,
  };
}

