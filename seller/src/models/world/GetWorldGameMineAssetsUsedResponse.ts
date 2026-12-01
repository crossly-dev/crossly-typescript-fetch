import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldGameMineAssetsUsedResponseData,
  GetWorldGameMineAssetsUsedResponseDataFromJSON,
  GetWorldGameMineAssetsUsedResponseDataFromJSONTyped,
  GetWorldGameMineAssetsUsedResponseDataToJSON,
} from './GetWorldGameMineAssetsUsedResponseData.ts';

export interface GetWorldGameMineAssetsUsedResponse {
  data: GetWorldGameMineAssetsUsedResponseData;
}

export function GetWorldGameMineAssetsUsedResponseFromJSON(json: any): GetWorldGameMineAssetsUsedResponse {
  return GetWorldGameMineAssetsUsedResponseFromJSONTyped(json, false);
}

export function GetWorldGameMineAssetsUsedResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldGameMineAssetsUsedResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetWorldGameMineAssetsUsedResponseDataFromJSON(json['data']),
  };
}

export function GetWorldGameMineAssetsUsedResponseToJSON(value?: GetWorldGameMineAssetsUsedResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetWorldGameMineAssetsUsedResponseDataToJSON(value.data),
  };
}

