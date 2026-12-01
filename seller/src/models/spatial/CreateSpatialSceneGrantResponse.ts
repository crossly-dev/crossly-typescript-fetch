import { exists, mapValues } from '../../runtime.ts';
import {
  CreateSpatialSceneGrantResponseData,
  CreateSpatialSceneGrantResponseDataFromJSON,
  CreateSpatialSceneGrantResponseDataFromJSONTyped,
  CreateSpatialSceneGrantResponseDataToJSON,
} from './CreateSpatialSceneGrantResponseData.ts';

export interface CreateSpatialSceneGrantResponse {
  data: CreateSpatialSceneGrantResponseData;
}

export function CreateSpatialSceneGrantResponseFromJSON(json: any): CreateSpatialSceneGrantResponse {
  return CreateSpatialSceneGrantResponseFromJSONTyped(json, false);
}

export function CreateSpatialSceneGrantResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateSpatialSceneGrantResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateSpatialSceneGrantResponseDataFromJSON(json['data']),
  };
}

export function CreateSpatialSceneGrantResponseToJSON(value?: CreateSpatialSceneGrantResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateSpatialSceneGrantResponseDataToJSON(value.data),
  };
}

