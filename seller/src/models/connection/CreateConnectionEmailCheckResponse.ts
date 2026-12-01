import { exists, mapValues } from '../../runtime.ts';
import {
  CreateConnectionEmailCheckResponseData,
  CreateConnectionEmailCheckResponseDataFromJSON,
  CreateConnectionEmailCheckResponseDataFromJSONTyped,
  CreateConnectionEmailCheckResponseDataToJSON,
} from './CreateConnectionEmailCheckResponseData.ts';

export interface CreateConnectionEmailCheckResponse {
  data: CreateConnectionEmailCheckResponseData;
}

export function CreateConnectionEmailCheckResponseFromJSON(json: any): CreateConnectionEmailCheckResponse {
  return CreateConnectionEmailCheckResponseFromJSONTyped(json, false);
}

export function CreateConnectionEmailCheckResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateConnectionEmailCheckResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateConnectionEmailCheckResponseDataFromJSON(json['data']),
  };
}

export function CreateConnectionEmailCheckResponseToJSON(value?: CreateConnectionEmailCheckResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateConnectionEmailCheckResponseDataToJSON(value.data),
  };
}

