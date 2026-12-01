import { exists, mapValues } from '../../runtime.ts';
import {
  CreateCosmHandleResponseData,
  CreateCosmHandleResponseDataFromJSON,
  CreateCosmHandleResponseDataFromJSONTyped,
  CreateCosmHandleResponseDataToJSON,
} from './CreateCosmHandleResponseData.ts';

export interface CreateCosmHandleResponse {
  data: CreateCosmHandleResponseData;
}

export function CreateCosmHandleResponseFromJSON(json: any): CreateCosmHandleResponse {
  return CreateCosmHandleResponseFromJSONTyped(json, false);
}

export function CreateCosmHandleResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCosmHandleResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateCosmHandleResponseDataFromJSON(json['data']),
  };
}

export function CreateCosmHandleResponseToJSON(value?: CreateCosmHandleResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateCosmHandleResponseDataToJSON(value.data),
  };
}

