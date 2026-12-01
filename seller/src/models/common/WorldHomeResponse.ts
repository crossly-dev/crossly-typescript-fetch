import { exists, mapValues } from '../../runtime.ts';
import {
  GetHomeResponse,
  GetHomeResponseFromJSON,
  GetHomeResponseFromJSONTyped,
  GetHomeResponseToJSON,
} from '../home/GetHomeResponse.ts';

export interface WorldHomeResponse {
  data: GetHomeResponse;
}

export function WorldHomeResponseFromJSON(json: any): WorldHomeResponse {
  return WorldHomeResponseFromJSONTyped(json, false);
}

export function WorldHomeResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): WorldHomeResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetHomeResponseFromJSON(json['data']),
  };
}

export function WorldHomeResponseToJSON(value?: WorldHomeResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetHomeResponseToJSON(value.data),
  };
}

