import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorldInteractiveAssetResponseData,
  CreateWorldInteractiveAssetResponseDataFromJSON,
  CreateWorldInteractiveAssetResponseDataFromJSONTyped,
  CreateWorldInteractiveAssetResponseDataToJSON,
} from './CreateWorldInteractiveAssetResponseData.ts';

export interface CreateWorldInteractiveAssetResponse {
  data: CreateWorldInteractiveAssetResponseData;
}

export function CreateWorldInteractiveAssetResponseFromJSON(json: any): CreateWorldInteractiveAssetResponse {
  return CreateWorldInteractiveAssetResponseFromJSONTyped(json, false);
}

export function CreateWorldInteractiveAssetResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldInteractiveAssetResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateWorldInteractiveAssetResponseDataFromJSON(json['data']),
  };
}

export function CreateWorldInteractiveAssetResponseToJSON(value?: CreateWorldInteractiveAssetResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateWorldInteractiveAssetResponseDataToJSON(value.data),
  };
}

