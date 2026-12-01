import { exists, mapValues } from '../../runtime.ts';
import {
  WorldResponse3Data,
  WorldResponse3DataFromJSON,
  WorldResponse3DataFromJSONTyped,
  WorldResponse3DataToJSON,
} from './WorldResponse3Data.ts';

export interface WorldResponse3 {
  data: WorldResponse3Data;
}

export function WorldResponse3FromJSON(json: any): WorldResponse3 {
  return WorldResponse3FromJSONTyped(json, false);
}

export function WorldResponse3FromJSONTyped(json: any, ignoreDiscriminator: boolean): WorldResponse3 {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': WorldResponse3DataFromJSON(json['data']),
  };
}

export function WorldResponse3ToJSON(value?: WorldResponse3 | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': WorldResponse3DataToJSON(value.data),
  };
}

