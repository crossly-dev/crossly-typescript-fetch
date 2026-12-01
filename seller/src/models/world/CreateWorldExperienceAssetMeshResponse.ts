import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorldExperienceAssetMeshResponseData,
  CreateWorldExperienceAssetMeshResponseDataFromJSON,
  CreateWorldExperienceAssetMeshResponseDataFromJSONTyped,
  CreateWorldExperienceAssetMeshResponseDataToJSON,
} from './CreateWorldExperienceAssetMeshResponseData.ts';

export interface CreateWorldExperienceAssetMeshResponse {
  data: CreateWorldExperienceAssetMeshResponseData;
}

export function CreateWorldExperienceAssetMeshResponseFromJSON(json: any): CreateWorldExperienceAssetMeshResponse {
  return CreateWorldExperienceAssetMeshResponseFromJSONTyped(json, false);
}

export function CreateWorldExperienceAssetMeshResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperienceAssetMeshResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateWorldExperienceAssetMeshResponseDataFromJSON(json['data']),
  };
}

export function CreateWorldExperienceAssetMeshResponseToJSON(value?: CreateWorldExperienceAssetMeshResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateWorldExperienceAssetMeshResponseDataToJSON(value.data),
  };
}

