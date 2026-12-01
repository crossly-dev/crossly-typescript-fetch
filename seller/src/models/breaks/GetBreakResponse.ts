import { exists, mapValues } from '../../runtime.ts';
import {
  GetBreakResponseData,
  GetBreakResponseDataFromJSON,
  GetBreakResponseDataFromJSONTyped,
  GetBreakResponseDataToJSON,
} from './GetBreakResponseData.ts';

export interface GetBreakResponse {
  data: GetBreakResponseData;
}

export function GetBreakResponseFromJSON(json: any): GetBreakResponse {
  return GetBreakResponseFromJSONTyped(json, false);
}

export function GetBreakResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBreakResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetBreakResponseDataFromJSON(json['data']),
  };
}

export function GetBreakResponseToJSON(value?: GetBreakResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetBreakResponseDataToJSON(value.data),
  };
}

