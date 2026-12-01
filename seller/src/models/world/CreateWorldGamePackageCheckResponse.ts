import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorldGamePackageCheckResponseData,
  CreateWorldGamePackageCheckResponseDataFromJSON,
  CreateWorldGamePackageCheckResponseDataFromJSONTyped,
  CreateWorldGamePackageCheckResponseDataToJSON,
} from './CreateWorldGamePackageCheckResponseData.ts';

export interface CreateWorldGamePackageCheckResponse {
  data: CreateWorldGamePackageCheckResponseData;
}

export function CreateWorldGamePackageCheckResponseFromJSON(json: any): CreateWorldGamePackageCheckResponse {
  return CreateWorldGamePackageCheckResponseFromJSONTyped(json, false);
}

export function CreateWorldGamePackageCheckResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldGamePackageCheckResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateWorldGamePackageCheckResponseDataFromJSON(json['data']),
  };
}

export function CreateWorldGamePackageCheckResponseToJSON(value?: CreateWorldGamePackageCheckResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateWorldGamePackageCheckResponseDataToJSON(value.data),
  };
}

