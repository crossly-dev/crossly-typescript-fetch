import { exists, mapValues } from '../../runtime.ts';
import {
  CreateSpatialScenePlaceResponseData,
  CreateSpatialScenePlaceResponseDataFromJSON,
  CreateSpatialScenePlaceResponseDataFromJSONTyped,
  CreateSpatialScenePlaceResponseDataToJSON,
} from './CreateSpatialScenePlaceResponseData.ts';

export interface CreateSpatialScenePlaceResponse {
  data: CreateSpatialScenePlaceResponseData;
}

export function CreateSpatialScenePlaceResponseFromJSON(json: any): CreateSpatialScenePlaceResponse {
  return CreateSpatialScenePlaceResponseFromJSONTyped(json, false);
}

export function CreateSpatialScenePlaceResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateSpatialScenePlaceResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateSpatialScenePlaceResponseDataFromJSON(json['data']),
  };
}

export function CreateSpatialScenePlaceResponseToJSON(value?: CreateSpatialScenePlaceResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateSpatialScenePlaceResponseDataToJSON(value.data),
  };
}

