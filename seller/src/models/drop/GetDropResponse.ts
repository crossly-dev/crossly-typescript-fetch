import { exists, mapValues } from '../../runtime.ts';
import {
  GetDropResponseDrop,
  GetDropResponseDropFromJSON,
  GetDropResponseDropFromJSONTyped,
  GetDropResponseDropToJSON,
} from './GetDropResponseDrop.ts';

export interface GetDropResponse {
  drop: GetDropResponseDrop;
}

export function GetDropResponseFromJSON(json: any): GetDropResponse {
  return GetDropResponseFromJSONTyped(json, false);
}

export function GetDropResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetDropResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'drop': GetDropResponseDropFromJSON(json['drop']),
  };
}

export function GetDropResponseToJSON(value?: GetDropResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'drop': GetDropResponseDropToJSON(value.drop),
  };
}

