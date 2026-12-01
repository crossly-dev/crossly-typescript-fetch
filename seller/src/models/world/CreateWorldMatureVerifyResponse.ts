import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorldMatureVerifyResponseData,
  CreateWorldMatureVerifyResponseDataFromJSON,
  CreateWorldMatureVerifyResponseDataFromJSONTyped,
  CreateWorldMatureVerifyResponseDataToJSON,
} from './CreateWorldMatureVerifyResponseData.ts';

export interface CreateWorldMatureVerifyResponse {
  data: CreateWorldMatureVerifyResponseData;
}

export function CreateWorldMatureVerifyResponseFromJSON(json: any): CreateWorldMatureVerifyResponse {
  return CreateWorldMatureVerifyResponseFromJSONTyped(json, false);
}

export function CreateWorldMatureVerifyResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldMatureVerifyResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateWorldMatureVerifyResponseDataFromJSON(json['data']),
  };
}

export function CreateWorldMatureVerifyResponseToJSON(value?: CreateWorldMatureVerifyResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateWorldMatureVerifyResponseDataToJSON(value.data),
  };
}

