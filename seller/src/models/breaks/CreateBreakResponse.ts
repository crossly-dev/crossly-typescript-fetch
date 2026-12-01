import { exists, mapValues } from '../../runtime.ts';
import {
  IdResponse,
  IdResponseFromJSON,
  IdResponseFromJSONTyped,
  IdResponseToJSON,
} from '../common/IdResponse.ts';

export interface CreateBreakResponse {
  data: IdResponse;
}

export function CreateBreakResponseFromJSON(json: any): CreateBreakResponse {
  return CreateBreakResponseFromJSONTyped(json, false);
}

export function CreateBreakResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBreakResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': IdResponseFromJSON(json['data']),
  };
}

export function CreateBreakResponseToJSON(value?: CreateBreakResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': IdResponseToJSON(value.data),
  };
}

