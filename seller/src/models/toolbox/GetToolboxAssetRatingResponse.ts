import { exists, mapValues } from '../../runtime.ts';
import {
  GetToolboxAssetRatingResponseData,
  GetToolboxAssetRatingResponseDataFromJSON,
  GetToolboxAssetRatingResponseDataFromJSONTyped,
  GetToolboxAssetRatingResponseDataToJSON,
} from './GetToolboxAssetRatingResponseData.ts';

export interface GetToolboxAssetRatingResponse {
  data: GetToolboxAssetRatingResponseData;
}

export function GetToolboxAssetRatingResponseFromJSON(json: any): GetToolboxAssetRatingResponse {
  return GetToolboxAssetRatingResponseFromJSONTyped(json, false);
}

export function GetToolboxAssetRatingResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetToolboxAssetRatingResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetToolboxAssetRatingResponseDataFromJSON(json['data']),
  };
}

export function GetToolboxAssetRatingResponseToJSON(value?: GetToolboxAssetRatingResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetToolboxAssetRatingResponseDataToJSON(value.data),
  };
}

