import { exists, mapValues } from '../../runtime.ts';
import {
  CreateSpatialSceneInviteResponseData,
  CreateSpatialSceneInviteResponseDataFromJSON,
  CreateSpatialSceneInviteResponseDataFromJSONTyped,
  CreateSpatialSceneInviteResponseDataToJSON,
} from './CreateSpatialSceneInviteResponseData.ts';

export interface CreateSpatialSceneInviteResponse {
  data: CreateSpatialSceneInviteResponseData;
}

export function CreateSpatialSceneInviteResponseFromJSON(json: any): CreateSpatialSceneInviteResponse {
  return CreateSpatialSceneInviteResponseFromJSONTyped(json, false);
}

export function CreateSpatialSceneInviteResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateSpatialSceneInviteResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateSpatialSceneInviteResponseDataFromJSON(json['data']),
  };
}

export function CreateSpatialSceneInviteResponseToJSON(value?: CreateSpatialSceneInviteResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateSpatialSceneInviteResponseDataToJSON(value.data),
  };
}

