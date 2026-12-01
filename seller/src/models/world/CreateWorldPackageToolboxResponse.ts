import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorldPackageToolboxResponseData,
  CreateWorldPackageToolboxResponseDataFromJSON,
  CreateWorldPackageToolboxResponseDataFromJSONTyped,
  CreateWorldPackageToolboxResponseDataToJSON,
} from './CreateWorldPackageToolboxResponseData.ts';

export interface CreateWorldPackageToolboxResponse {
  data: CreateWorldPackageToolboxResponseData;
}

export function CreateWorldPackageToolboxResponseFromJSON(json: any): CreateWorldPackageToolboxResponse {
  return CreateWorldPackageToolboxResponseFromJSONTyped(json, false);
}

export function CreateWorldPackageToolboxResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldPackageToolboxResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateWorldPackageToolboxResponseDataFromJSON(json['data']),
  };
}

export function CreateWorldPackageToolboxResponseToJSON(value?: CreateWorldPackageToolboxResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateWorldPackageToolboxResponseDataToJSON(value.data),
  };
}

