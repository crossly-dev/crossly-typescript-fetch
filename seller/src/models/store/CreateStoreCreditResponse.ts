import { exists, mapValues } from '../../runtime.ts';
import {
  CreateStoreCreditResponseData,
  CreateStoreCreditResponseDataFromJSON,
  CreateStoreCreditResponseDataFromJSONTyped,
  CreateStoreCreditResponseDataToJSON,
} from './CreateStoreCreditResponseData.ts';

export interface CreateStoreCreditResponse {
  data: CreateStoreCreditResponseData;
}

export function CreateStoreCreditResponseFromJSON(json: any): CreateStoreCreditResponse {
  return CreateStoreCreditResponseFromJSONTyped(json, false);
}

export function CreateStoreCreditResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateStoreCreditResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateStoreCreditResponseDataFromJSON(json['data']),
  };
}

export function CreateStoreCreditResponseToJSON(value?: CreateStoreCreditResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateStoreCreditResponseDataToJSON(value.data),
  };
}

