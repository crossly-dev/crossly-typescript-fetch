import { exists, mapValues } from '../../runtime.ts';
import {
  CreateTcgQueueResponseData,
  CreateTcgQueueResponseDataFromJSON,
  CreateTcgQueueResponseDataFromJSONTyped,
  CreateTcgQueueResponseDataToJSON,
} from './CreateTcgQueueResponseData.ts';

export interface CreateTcgQueueResponse {
  data: CreateTcgQueueResponseData;
}

export function CreateTcgQueueResponseFromJSON(json: any): CreateTcgQueueResponse {
  return CreateTcgQueueResponseFromJSONTyped(json, false);
}

export function CreateTcgQueueResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateTcgQueueResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateTcgQueueResponseDataFromJSON(json['data']),
  };
}

export function CreateTcgQueueResponseToJSON(value?: CreateTcgQueueResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateTcgQueueResponseDataToJSON(value.data),
  };
}

