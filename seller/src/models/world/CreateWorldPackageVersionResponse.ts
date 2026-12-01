import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorldPackageVersionResponseData,
  CreateWorldPackageVersionResponseDataFromJSON,
  CreateWorldPackageVersionResponseDataFromJSONTyped,
  CreateWorldPackageVersionResponseDataToJSON,
} from './CreateWorldPackageVersionResponseData.ts';

export interface CreateWorldPackageVersionResponse {
  data: CreateWorldPackageVersionResponseData;
}

export function CreateWorldPackageVersionResponseFromJSON(json: any): CreateWorldPackageVersionResponse {
  return CreateWorldPackageVersionResponseFromJSONTyped(json, false);
}

export function CreateWorldPackageVersionResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldPackageVersionResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateWorldPackageVersionResponseDataFromJSON(json['data']),
  };
}

export function CreateWorldPackageVersionResponseToJSON(value?: CreateWorldPackageVersionResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateWorldPackageVersionResponseDataToJSON(value.data),
  };
}

