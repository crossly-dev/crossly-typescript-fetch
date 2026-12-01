import { exists, mapValues } from '../../runtime.ts';
import {
  GetToolboxAssetResponseData,
  GetToolboxAssetResponseDataFromJSON,
  GetToolboxAssetResponseDataFromJSONTyped,
  GetToolboxAssetResponseDataToJSON,
} from './GetToolboxAssetResponseData.ts';

export interface GetToolboxAssetResponse {
  data: GetToolboxAssetResponseData;
}

export function GetToolboxAssetResponseFromJSON(json: any): GetToolboxAssetResponse {
  return GetToolboxAssetResponseFromJSONTyped(json, false);
}

export function GetToolboxAssetResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetToolboxAssetResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetToolboxAssetResponseDataFromJSON(json['data']),
  };
}

export function GetToolboxAssetResponseToJSON(value?: GetToolboxAssetResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetToolboxAssetResponseDataToJSON(value.data),
  };
}

