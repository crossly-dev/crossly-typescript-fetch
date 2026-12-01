import { exists, mapValues } from '../../runtime.ts';
import {
  GetRentalCalendarResponseDataItems,
  GetRentalCalendarResponseDataItemsFromJSON,
  GetRentalCalendarResponseDataItemsFromJSONTyped,
  GetRentalCalendarResponseDataItemsToJSON,
} from './GetRentalCalendarResponseDataItems.ts';

export interface GetRentalCalendarResponseData {
  from: string;
  to: string;
  items: Array<GetRentalCalendarResponseDataItems>;
}

export function GetRentalCalendarResponseDataFromJSON(json: any): GetRentalCalendarResponseData {
  return GetRentalCalendarResponseDataFromJSONTyped(json, false);
}

export function GetRentalCalendarResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetRentalCalendarResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'from': json['from'],
    'to': json['to'],
    'items': ((json['items'] as Array<any>).map(GetRentalCalendarResponseDataItemsFromJSON)),
  };
}

export function GetRentalCalendarResponseDataToJSON(value?: GetRentalCalendarResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'from': value.from,
    'to': value.to,
    'items': ((value.items as Array<any>).map(GetRentalCalendarResponseDataItemsToJSON)),
  };
}

