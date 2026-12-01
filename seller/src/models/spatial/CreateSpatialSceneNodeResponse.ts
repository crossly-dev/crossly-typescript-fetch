import { exists, mapValues } from '../../runtime.ts';
import {
  CreateSpatialSceneNodeResponseData,
  CreateSpatialSceneNodeResponseDataFromJSON,
  CreateSpatialSceneNodeResponseDataFromJSONTyped,
  CreateSpatialSceneNodeResponseDataToJSON,
} from './CreateSpatialSceneNodeResponseData.ts';

export interface CreateSpatialSceneNodeResponse {
  data: CreateSpatialSceneNodeResponseData;
}

export function CreateSpatialSceneNodeResponseFromJSON(json: any): CreateSpatialSceneNodeResponse {
  return CreateSpatialSceneNodeResponseFromJSONTyped(json, false);
}

export function CreateSpatialSceneNodeResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateSpatialSceneNodeResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateSpatialSceneNodeResponseDataFromJSON(json['data']),
  };
}

export function CreateSpatialSceneNodeResponseToJSON(value?: CreateSpatialSceneNodeResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateSpatialSceneNodeResponseDataToJSON(value.data),
  };
}

