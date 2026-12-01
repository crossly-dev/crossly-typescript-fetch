import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorldSpaceResponseData,
  CreateWorldSpaceResponseDataFromJSON,
  CreateWorldSpaceResponseDataFromJSONTyped,
  CreateWorldSpaceResponseDataToJSON,
} from './CreateWorldSpaceResponseData.ts';

export interface CreateWorldSpaceResponse {
  data: CreateWorldSpaceResponseData;
}

export function CreateWorldSpaceResponseFromJSON(json: any): CreateWorldSpaceResponse {
  return CreateWorldSpaceResponseFromJSONTyped(json, false);
}

export function CreateWorldSpaceResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldSpaceResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateWorldSpaceResponseDataFromJSON(json['data']),
  };
}

export function CreateWorldSpaceResponseToJSON(value?: CreateWorldSpaceResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateWorldSpaceResponseDataToJSON(value.data),
  };
}

