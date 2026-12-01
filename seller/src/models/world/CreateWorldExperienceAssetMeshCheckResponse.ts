import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorldExperienceAssetMeshCheckResponseData,
  CreateWorldExperienceAssetMeshCheckResponseDataFromJSON,
  CreateWorldExperienceAssetMeshCheckResponseDataFromJSONTyped,
  CreateWorldExperienceAssetMeshCheckResponseDataToJSON,
} from './CreateWorldExperienceAssetMeshCheckResponseData.ts';

export interface CreateWorldExperienceAssetMeshCheckResponse {
  data: CreateWorldExperienceAssetMeshCheckResponseData;
}

export function CreateWorldExperienceAssetMeshCheckResponseFromJSON(json: any): CreateWorldExperienceAssetMeshCheckResponse {
  return CreateWorldExperienceAssetMeshCheckResponseFromJSONTyped(json, false);
}

export function CreateWorldExperienceAssetMeshCheckResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperienceAssetMeshCheckResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateWorldExperienceAssetMeshCheckResponseDataFromJSON(json['data']),
  };
}

export function CreateWorldExperienceAssetMeshCheckResponseToJSON(value?: CreateWorldExperienceAssetMeshCheckResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateWorldExperienceAssetMeshCheckResponseDataToJSON(value.data),
  };
}

