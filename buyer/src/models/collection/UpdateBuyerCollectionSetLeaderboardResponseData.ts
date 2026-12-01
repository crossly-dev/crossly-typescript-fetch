import { exists, mapValues } from '../../runtime.ts';
export interface UpdateBuyerCollectionSetLeaderboardResponseData {
  ok: boolean;
  optIn: boolean;
}

export function UpdateBuyerCollectionSetLeaderboardResponseDataFromJSON(json: any): UpdateBuyerCollectionSetLeaderboardResponseData {
  return UpdateBuyerCollectionSetLeaderboardResponseDataFromJSONTyped(json, false);
}

export function UpdateBuyerCollectionSetLeaderboardResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateBuyerCollectionSetLeaderboardResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'ok': json['ok'],
    'optIn': json['optIn'],
  };
}

export function UpdateBuyerCollectionSetLeaderboardResponseDataToJSON(value?: UpdateBuyerCollectionSetLeaderboardResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'ok': value.ok,
    'optIn': value.optIn,
  };
}

