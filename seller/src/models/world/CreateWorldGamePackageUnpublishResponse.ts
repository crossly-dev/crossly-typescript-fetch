import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorldGamePackageUnpublishResponseData,
  CreateWorldGamePackageUnpublishResponseDataFromJSON,
  CreateWorldGamePackageUnpublishResponseDataFromJSONTyped,
  CreateWorldGamePackageUnpublishResponseDataToJSON,
} from './CreateWorldGamePackageUnpublishResponseData.ts';

export interface CreateWorldGamePackageUnpublishResponse {
  data: CreateWorldGamePackageUnpublishResponseData;
}

export function CreateWorldGamePackageUnpublishResponseFromJSON(json: any): CreateWorldGamePackageUnpublishResponse {
  return CreateWorldGamePackageUnpublishResponseFromJSONTyped(json, false);
}

export function CreateWorldGamePackageUnpublishResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldGamePackageUnpublishResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateWorldGamePackageUnpublishResponseDataFromJSON(json['data']),
  };
}

export function CreateWorldGamePackageUnpublishResponseToJSON(value?: CreateWorldGamePackageUnpublishResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateWorldGamePackageUnpublishResponseDataToJSON(value.data),
  };
}

