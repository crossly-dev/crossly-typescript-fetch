import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorldDecorRetractResponseData,
  CreateWorldDecorRetractResponseDataFromJSON,
  CreateWorldDecorRetractResponseDataFromJSONTyped,
  CreateWorldDecorRetractResponseDataToJSON,
} from './CreateWorldDecorRetractResponseData.ts';

export interface CreateWorldDecorRetractResponse {
  data: CreateWorldDecorRetractResponseData;
}

export function CreateWorldDecorRetractResponseFromJSON(json: any): CreateWorldDecorRetractResponse {
  return CreateWorldDecorRetractResponseFromJSONTyped(json, false);
}

export function CreateWorldDecorRetractResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldDecorRetractResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateWorldDecorRetractResponseDataFromJSON(json['data']),
  };
}

export function CreateWorldDecorRetractResponseToJSON(value?: CreateWorldDecorRetractResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateWorldDecorRetractResponseDataToJSON(value.data),
  };
}

