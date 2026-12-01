import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldPlazaResponseData,
  GetWorldPlazaResponseDataFromJSON,
  GetWorldPlazaResponseDataFromJSONTyped,
  GetWorldPlazaResponseDataToJSON,
} from './GetWorldPlazaResponseData.ts';

export interface GetWorldPlazaResponse {
  data: GetWorldPlazaResponseData;
}

export function GetWorldPlazaResponseFromJSON(json: any): GetWorldPlazaResponse {
  return GetWorldPlazaResponseFromJSONTyped(json, false);
}

export function GetWorldPlazaResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldPlazaResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetWorldPlazaResponseDataFromJSON(json['data']),
  };
}

export function GetWorldPlazaResponseToJSON(value?: GetWorldPlazaResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetWorldPlazaResponseDataToJSON(value.data),
  };
}

