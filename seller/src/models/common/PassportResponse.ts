import { exists, mapValues } from '../../runtime.ts';
import {
  PassportResponseData,
  PassportResponseDataFromJSON,
  PassportResponseDataFromJSONTyped,
  PassportResponseDataToJSON,
} from './PassportResponseData.ts';

export interface PassportResponse {
  data: PassportResponseData;
}

export function PassportResponseFromJSON(json: any): PassportResponse {
  return PassportResponseFromJSONTyped(json, false);
}

export function PassportResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): PassportResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': PassportResponseDataFromJSON(json['data']),
  };
}

export function PassportResponseToJSON(value?: PassportResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': PassportResponseDataToJSON(value.data),
  };
}

