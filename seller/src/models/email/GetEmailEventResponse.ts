import { exists, mapValues } from '../../runtime.ts';
import {
  GetEmailEventResponseData,
  GetEmailEventResponseDataFromJSON,
  GetEmailEventResponseDataFromJSONTyped,
  GetEmailEventResponseDataToJSON,
} from './GetEmailEventResponseData.ts';

export interface GetEmailEventResponse {
  data: GetEmailEventResponseData;
}

export function GetEmailEventResponseFromJSON(json: any): GetEmailEventResponse {
  return GetEmailEventResponseFromJSONTyped(json, false);
}

export function GetEmailEventResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetEmailEventResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetEmailEventResponseDataFromJSON(json['data']),
  };
}

export function GetEmailEventResponseToJSON(value?: GetEmailEventResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetEmailEventResponseDataToJSON(value.data),
  };
}

