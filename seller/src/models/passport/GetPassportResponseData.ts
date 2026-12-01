import { exists, mapValues } from '../../runtime.ts';
import {
  GetPassportResponseDataItem,
  GetPassportResponseDataItemFromJSON,
  GetPassportResponseDataItemFromJSONTyped,
  GetPassportResponseDataItemToJSON,
} from './GetPassportResponseDataItem.ts';
import {
  GetPassportResponseDataListings,
  GetPassportResponseDataListingsFromJSON,
  GetPassportResponseDataListingsFromJSONTyped,
  GetPassportResponseDataListingsToJSON,
} from './GetPassportResponseDataListings.ts';
import {
  GetPassportResponseDataScans,
  GetPassportResponseDataScansFromJSON,
  GetPassportResponseDataScansFromJSONTyped,
  GetPassportResponseDataScansToJSON,
} from './GetPassportResponseDataScans.ts';
import {
  ListPassportEventsItem,
  ListPassportEventsItemFromJSON,
  ListPassportEventsItemFromJSONTyped,
  ListPassportEventsItemToJSON,
} from './ListPassportEventsItem.ts';
import {
  ListPassportsItem,
  ListPassportsItemFromJSON,
  ListPassportsItemFromJSONTyped,
  ListPassportsItemToJSON,
} from './ListPassportsItem.ts';

export interface GetPassportResponseData {
  passport: ListPassportsItem;
  item: GetPassportResponseDataItem;
  listings: Array<GetPassportResponseDataListings>;
  events: Array<ListPassportEventsItem>;
  /**
   * The last 30 days, newest first.
   */
  scans: Array<GetPassportResponseDataScans>;
  owners: number;
  sold: boolean;
}

export function GetPassportResponseDataFromJSON(json: any): GetPassportResponseData {
  return GetPassportResponseDataFromJSONTyped(json, false);
}

export function GetPassportResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetPassportResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'passport': ListPassportsItemFromJSON(json['passport']),
    'item': GetPassportResponseDataItemFromJSON(json['item']),
    'listings': ((json['listings'] as Array<any>).map(GetPassportResponseDataListingsFromJSON)),
    'events': ((json['events'] as Array<any>).map(ListPassportEventsItemFromJSON)),
    'scans': ((json['scans'] as Array<any>).map(GetPassportResponseDataScansFromJSON)),
    'owners': json['owners'],
    'sold': json['sold'],
  };
}

export function GetPassportResponseDataToJSON(value?: GetPassportResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'passport': ListPassportsItemToJSON(value.passport),
    'item': GetPassportResponseDataItemToJSON(value.item),
    'listings': ((value.listings as Array<any>).map(GetPassportResponseDataListingsToJSON)),
    'events': ((value.events as Array<any>).map(ListPassportEventsItemToJSON)),
    'scans': ((value.scans as Array<any>).map(GetPassportResponseDataScansToJSON)),
    'owners': value.owners,
    'sold': value.sold,
  };
}

