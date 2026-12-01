import { exists, mapValues } from '../../runtime.ts';
import {
  GetLocationContentResponseDataFill,
  GetLocationContentResponseDataFillFromJSON,
  GetLocationContentResponseDataFillFromJSONTyped,
  GetLocationContentResponseDataFillToJSON,
} from './GetLocationContentResponseDataFill.ts';
import {
  GetLocationContentResponseDataItems,
  GetLocationContentResponseDataItemsFromJSON,
  GetLocationContentResponseDataItemsFromJSONTyped,
  GetLocationContentResponseDataItemsToJSON,
} from './GetLocationContentResponseDataItems.ts';
import {
  GetLocationContentResponseDataUnits,
  GetLocationContentResponseDataUnitsFromJSON,
  GetLocationContentResponseDataUnitsFromJSONTyped,
  GetLocationContentResponseDataUnitsToJSON,
} from './GetLocationContentResponseDataUnits.ts';
import {
  ListLocationsItem,
  ListLocationsItemFromJSON,
  ListLocationsItemFromJSONTyped,
  ListLocationsItemToJSON,
} from './ListLocationsItem.ts';

export interface GetLocationContentResponseData {
  location: ListLocationsItem;
  path: Array<string>;
  children: Array<ListLocationsItem>;
  items: Array<GetLocationContentResponseDataItems>;
  units: Array<GetLocationContentResponseDataUnits>;
  fill?: GetLocationContentResponseDataFill | null;
}

export function GetLocationContentResponseDataFromJSON(json: any): GetLocationContentResponseData {
  return GetLocationContentResponseDataFromJSONTyped(json, false);
}

export function GetLocationContentResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetLocationContentResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'location': ListLocationsItemFromJSON(json['location']),
    'path': json['path'],
    'children': ((json['children'] as Array<any>).map(ListLocationsItemFromJSON)),
    'items': ((json['items'] as Array<any>).map(GetLocationContentResponseDataItemsFromJSON)),
    'units': ((json['units'] as Array<any>).map(GetLocationContentResponseDataUnitsFromJSON)),
    'fill': !exists(json, 'fill') ? undefined : GetLocationContentResponseDataFillFromJSON(json['fill']),
  };
}

export function GetLocationContentResponseDataToJSON(value?: GetLocationContentResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'location': ListLocationsItemToJSON(value.location),
    'path': value.path,
    'children': ((value.children as Array<any>).map(ListLocationsItemToJSON)),
    'items': ((value.items as Array<any>).map(GetLocationContentResponseDataItemsToJSON)),
    'units': ((value.units as Array<any>).map(GetLocationContentResponseDataUnitsToJSON)),
    'fill': GetLocationContentResponseDataFillToJSON(value.fill),
  };
}

