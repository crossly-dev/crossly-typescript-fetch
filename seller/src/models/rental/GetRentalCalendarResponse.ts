import { exists, mapValues } from '../../runtime.ts';
import {
  GetRentalCalendarResponseData,
  GetRentalCalendarResponseDataFromJSON,
  GetRentalCalendarResponseDataFromJSONTyped,
  GetRentalCalendarResponseDataToJSON,
} from './GetRentalCalendarResponseData.ts';

export interface GetRentalCalendarResponse {
  data: GetRentalCalendarResponseData;
}

export function GetRentalCalendarResponseFromJSON(json: any): GetRentalCalendarResponse {
  return GetRentalCalendarResponseFromJSONTyped(json, false);
}

export function GetRentalCalendarResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetRentalCalendarResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetRentalCalendarResponseDataFromJSON(json['data']),
  };
}

export function GetRentalCalendarResponseToJSON(value?: GetRentalCalendarResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetRentalCalendarResponseDataToJSON(value.data),
  };
}

