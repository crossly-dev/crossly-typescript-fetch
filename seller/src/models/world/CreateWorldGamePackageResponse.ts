import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorldGamePackageResponseData,
  CreateWorldGamePackageResponseDataFromJSON,
  CreateWorldGamePackageResponseDataFromJSONTyped,
  CreateWorldGamePackageResponseDataToJSON,
} from './CreateWorldGamePackageResponseData.ts';

export interface CreateWorldGamePackageResponse {
  data: CreateWorldGamePackageResponseData;
}

export function CreateWorldGamePackageResponseFromJSON(json: any): CreateWorldGamePackageResponse {
  return CreateWorldGamePackageResponseFromJSONTyped(json, false);
}

export function CreateWorldGamePackageResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldGamePackageResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateWorldGamePackageResponseDataFromJSON(json['data']),
  };
}

export function CreateWorldGamePackageResponseToJSON(value?: CreateWorldGamePackageResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateWorldGamePackageResponseDataToJSON(value.data),
  };
}

