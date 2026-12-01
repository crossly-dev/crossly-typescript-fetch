import { exists, mapValues } from '../../runtime.ts';
import {
  UpdateBuyerCollectionSetLeaderboardResponseData,
  UpdateBuyerCollectionSetLeaderboardResponseDataFromJSON,
  UpdateBuyerCollectionSetLeaderboardResponseDataFromJSONTyped,
  UpdateBuyerCollectionSetLeaderboardResponseDataToJSON,
} from './UpdateBuyerCollectionSetLeaderboardResponseData.ts';

export interface UpdateBuyerCollectionSetLeaderboardResponse {
  data: UpdateBuyerCollectionSetLeaderboardResponseData;
}

export function UpdateBuyerCollectionSetLeaderboardResponseFromJSON(json: any): UpdateBuyerCollectionSetLeaderboardResponse {
  return UpdateBuyerCollectionSetLeaderboardResponseFromJSONTyped(json, false);
}

export function UpdateBuyerCollectionSetLeaderboardResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateBuyerCollectionSetLeaderboardResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': UpdateBuyerCollectionSetLeaderboardResponseDataFromJSON(json['data']),
  };
}

export function UpdateBuyerCollectionSetLeaderboardResponseToJSON(value?: UpdateBuyerCollectionSetLeaderboardResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': UpdateBuyerCollectionSetLeaderboardResponseDataToJSON(value.data),
  };
}

