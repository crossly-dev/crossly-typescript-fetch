import { exists, mapValues } from '../../runtime.ts';
import {
  CreateCbxReserveResponseData,
  CreateCbxReserveResponseDataFromJSON,
  CreateCbxReserveResponseDataFromJSONTyped,
  CreateCbxReserveResponseDataToJSON,
} from './CreateCbxReserveResponseData.ts';

export interface CreateCbxReserveResponse {
  data: CreateCbxReserveResponseData;
}

export function CreateCbxReserveResponseFromJSON(json: any): CreateCbxReserveResponse {
  return CreateCbxReserveResponseFromJSONTyped(json, false);
}

export function CreateCbxReserveResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxReserveResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateCbxReserveResponseDataFromJSON(json['data']),
  };
}

export function CreateCbxReserveResponseToJSON(value?: CreateCbxReserveResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateCbxReserveResponseDataToJSON(value.data),
  };
}

