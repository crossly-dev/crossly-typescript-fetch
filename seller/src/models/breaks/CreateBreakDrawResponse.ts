import { exists, mapValues } from '../../runtime.ts';
import {
  CreateBreakDrawResponseData,
  CreateBreakDrawResponseDataFromJSON,
  CreateBreakDrawResponseDataFromJSONTyped,
  CreateBreakDrawResponseDataToJSON,
} from './CreateBreakDrawResponseData.ts';

export interface CreateBreakDrawResponse {
  data: CreateBreakDrawResponseData;
}

export function CreateBreakDrawResponseFromJSON(json: any): CreateBreakDrawResponse {
  return CreateBreakDrawResponseFromJSONTyped(json, false);
}

export function CreateBreakDrawResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBreakDrawResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateBreakDrawResponseDataFromJSON(json['data']),
  };
}

export function CreateBreakDrawResponseToJSON(value?: CreateBreakDrawResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateBreakDrawResponseDataToJSON(value.data),
  };
}

