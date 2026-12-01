import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorldGamePackageRestoreResponseData,
  CreateWorldGamePackageRestoreResponseDataFromJSON,
  CreateWorldGamePackageRestoreResponseDataFromJSONTyped,
  CreateWorldGamePackageRestoreResponseDataToJSON,
} from './CreateWorldGamePackageRestoreResponseData.ts';

export interface CreateWorldGamePackageRestoreResponse {
  data: CreateWorldGamePackageRestoreResponseData;
}

export function CreateWorldGamePackageRestoreResponseFromJSON(json: any): CreateWorldGamePackageRestoreResponse {
  return CreateWorldGamePackageRestoreResponseFromJSONTyped(json, false);
}

export function CreateWorldGamePackageRestoreResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldGamePackageRestoreResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateWorldGamePackageRestoreResponseDataFromJSON(json['data']),
  };
}

export function CreateWorldGamePackageRestoreResponseToJSON(value?: CreateWorldGamePackageRestoreResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateWorldGamePackageRestoreResponseDataToJSON(value.data),
  };
}

