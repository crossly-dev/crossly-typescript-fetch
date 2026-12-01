import { exists, mapValues } from '../../runtime.ts';
import {
  WorldResponseData,
  WorldResponseDataFromJSON,
  WorldResponseDataFromJSONTyped,
  WorldResponseDataToJSON,
} from './WorldResponseData.ts';

export interface WorldResponse {
  data: WorldResponseData;
}

export function WorldResponseFromJSON(json: any): WorldResponse {
  return WorldResponseFromJSONTyped(json, false);
}

export function WorldResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): WorldResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': WorldResponseDataFromJSON(json['data']),
  };
}

export function WorldResponseToJSON(value?: WorldResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': WorldResponseDataToJSON(value.data),
  };
}

