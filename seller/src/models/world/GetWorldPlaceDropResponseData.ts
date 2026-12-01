import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldPlaceDropResponseDataDrop,
  GetWorldPlaceDropResponseDataDropFromJSON,
  GetWorldPlaceDropResponseDataDropFromJSONTyped,
  GetWorldPlaceDropResponseDataDropToJSON,
} from './GetWorldPlaceDropResponseDataDrop.ts';

export interface GetWorldPlaceDropResponseData {
  drop?: GetWorldPlaceDropResponseDataDrop | null;
  waiting: number;
}

export function GetWorldPlaceDropResponseDataFromJSON(json: any): GetWorldPlaceDropResponseData {
  return GetWorldPlaceDropResponseDataFromJSONTyped(json, false);
}

export function GetWorldPlaceDropResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldPlaceDropResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'drop': !exists(json, 'drop') ? undefined : GetWorldPlaceDropResponseDataDropFromJSON(json['drop']),
    'waiting': json['waiting'],
  };
}

export function GetWorldPlaceDropResponseDataToJSON(value?: GetWorldPlaceDropResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'drop': GetWorldPlaceDropResponseDataDropToJSON(value.drop),
    'waiting': value.waiting,
  };
}

