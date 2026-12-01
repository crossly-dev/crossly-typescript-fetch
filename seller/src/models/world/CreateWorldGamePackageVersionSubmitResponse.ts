import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorldGamePackageVersionSubmitResponseData,
  CreateWorldGamePackageVersionSubmitResponseDataFromJSON,
  CreateWorldGamePackageVersionSubmitResponseDataFromJSONTyped,
  CreateWorldGamePackageVersionSubmitResponseDataToJSON,
} from './CreateWorldGamePackageVersionSubmitResponseData.ts';

export interface CreateWorldGamePackageVersionSubmitResponse {
  data: CreateWorldGamePackageVersionSubmitResponseData;
}

export function CreateWorldGamePackageVersionSubmitResponseFromJSON(json: any): CreateWorldGamePackageVersionSubmitResponse {
  return CreateWorldGamePackageVersionSubmitResponseFromJSONTyped(json, false);
}

export function CreateWorldGamePackageVersionSubmitResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldGamePackageVersionSubmitResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateWorldGamePackageVersionSubmitResponseDataFromJSON(json['data']),
  };
}

export function CreateWorldGamePackageVersionSubmitResponseToJSON(value?: CreateWorldGamePackageVersionSubmitResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateWorldGamePackageVersionSubmitResponseDataToJSON(value.data),
  };
}

