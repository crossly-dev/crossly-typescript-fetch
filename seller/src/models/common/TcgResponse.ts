import { exists, mapValues } from '../../runtime.ts';
import {
  TcgResponseData,
  TcgResponseDataFromJSON,
  TcgResponseDataFromJSONTyped,
  TcgResponseDataToJSON,
} from './TcgResponseData.ts';

export interface TcgResponse {
  data: TcgResponseData;
}

export function TcgResponseFromJSON(json: any): TcgResponse {
  return TcgResponseFromJSONTyped(json, false);
}

export function TcgResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): TcgResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': TcgResponseDataFromJSON(json['data']),
  };
}

export function TcgResponseToJSON(value?: TcgResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': TcgResponseDataToJSON(value.data),
  };
}

