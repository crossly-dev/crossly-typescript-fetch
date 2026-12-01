import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorldExperiencePlaceStudioInsertAssetResponseData,
  CreateWorldExperiencePlaceStudioInsertAssetResponseDataFromJSON,
  CreateWorldExperiencePlaceStudioInsertAssetResponseDataFromJSONTyped,
  CreateWorldExperiencePlaceStudioInsertAssetResponseDataToJSON,
} from './CreateWorldExperiencePlaceStudioInsertAssetResponseData.ts';

export interface CreateWorldExperiencePlaceStudioInsertAssetResponse {
  data: CreateWorldExperiencePlaceStudioInsertAssetResponseData;
}

export function CreateWorldExperiencePlaceStudioInsertAssetResponseFromJSON(json: any): CreateWorldExperiencePlaceStudioInsertAssetResponse {
  return CreateWorldExperiencePlaceStudioInsertAssetResponseFromJSONTyped(json, false);
}

export function CreateWorldExperiencePlaceStudioInsertAssetResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperiencePlaceStudioInsertAssetResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateWorldExperiencePlaceStudioInsertAssetResponseDataFromJSON(json['data']),
  };
}

export function CreateWorldExperiencePlaceStudioInsertAssetResponseToJSON(value?: CreateWorldExperiencePlaceStudioInsertAssetResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateWorldExperiencePlaceStudioInsertAssetResponseDataToJSON(value.data),
  };
}

