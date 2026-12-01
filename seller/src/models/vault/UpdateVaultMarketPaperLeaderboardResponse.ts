import { exists, mapValues } from '../../runtime.ts';
export interface UpdateVaultMarketPaperLeaderboardResponse {
  optIn: boolean;
  displayName?: string | null;
  playMoney: boolean;
  label: string;
}

export function UpdateVaultMarketPaperLeaderboardResponseFromJSON(json: any): UpdateVaultMarketPaperLeaderboardResponse {
  return UpdateVaultMarketPaperLeaderboardResponseFromJSONTyped(json, false);
}

export function UpdateVaultMarketPaperLeaderboardResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateVaultMarketPaperLeaderboardResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'optIn': json['optIn'],
    'displayName': !exists(json, 'displayName') ? undefined : json['displayName'],
    'playMoney': json['playMoney'],
    'label': json['label'],
  };
}

export function UpdateVaultMarketPaperLeaderboardResponseToJSON(value?: UpdateVaultMarketPaperLeaderboardResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'optIn': value.optIn,
    'displayName': value.displayName,
    'playMoney': value.playMoney,
    'label': value.label,
  };
}

