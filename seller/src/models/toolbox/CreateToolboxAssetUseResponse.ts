import { exists, mapValues } from '../../runtime.ts';
import {
  CreateToolboxAssetUseResponseData,
  CreateToolboxAssetUseResponseDataFromJSON,
  CreateToolboxAssetUseResponseDataFromJSONTyped,
  CreateToolboxAssetUseResponseDataToJSON,
} from './CreateToolboxAssetUseResponseData.ts';

export interface CreateToolboxAssetUseResponse {
  data: CreateToolboxAssetUseResponseData;
}

export function CreateToolboxAssetUseResponseFromJSON(json: any): CreateToolboxAssetUseResponse {
  return CreateToolboxAssetUseResponseFromJSONTyped(json, false);
}

export function CreateToolboxAssetUseResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateToolboxAssetUseResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateToolboxAssetUseResponseDataFromJSON(json['data']),
  };
}

export function CreateToolboxAssetUseResponseToJSON(value?: CreateToolboxAssetUseResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateToolboxAssetUseResponseDataToJSON(value.data),
  };
}

