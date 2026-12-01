import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorldGamePackagePublishResponseData,
  CreateWorldGamePackagePublishResponseDataFromJSON,
  CreateWorldGamePackagePublishResponseDataFromJSONTyped,
  CreateWorldGamePackagePublishResponseDataToJSON,
} from './CreateWorldGamePackagePublishResponseData.ts';

export interface CreateWorldGamePackagePublishResponse {
  data: CreateWorldGamePackagePublishResponseData;
}

export function CreateWorldGamePackagePublishResponseFromJSON(json: any): CreateWorldGamePackagePublishResponse {
  return CreateWorldGamePackagePublishResponseFromJSONTyped(json, false);
}

export function CreateWorldGamePackagePublishResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldGamePackagePublishResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateWorldGamePackagePublishResponseDataFromJSON(json['data']),
  };
}

export function CreateWorldGamePackagePublishResponseToJSON(value?: CreateWorldGamePackagePublishResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateWorldGamePackagePublishResponseDataToJSON(value.data),
  };
}

