import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldHomePlaceableResponseDataItems,
  GetWorldHomePlaceableResponseDataItemsFromJSON,
  GetWorldHomePlaceableResponseDataItemsFromJSONTyped,
  GetWorldHomePlaceableResponseDataItemsToJSON,
} from './GetWorldHomePlaceableResponseDataItems.ts';

export interface GetWorldHomePlaceableResponseData {
  items: Array<GetWorldHomePlaceableResponseDataItems>;
  furniture: Array<GetWorldHomePlaceableResponseDataItems>;
}

export function GetWorldHomePlaceableResponseDataFromJSON(json: any): GetWorldHomePlaceableResponseData {
  return GetWorldHomePlaceableResponseDataFromJSONTyped(json, false);
}

export function GetWorldHomePlaceableResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldHomePlaceableResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'items': ((json['items'] as Array<any>).map(GetWorldHomePlaceableResponseDataItemsFromJSON)),
    'furniture': ((json['furniture'] as Array<any>).map(GetWorldHomePlaceableResponseDataItemsFromJSON)),
  };
}

export function GetWorldHomePlaceableResponseDataToJSON(value?: GetWorldHomePlaceableResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'items': ((value.items as Array<any>).map(GetWorldHomePlaceableResponseDataItemsToJSON)),
    'furniture': ((value.furniture as Array<any>).map(GetWorldHomePlaceableResponseDataItemsToJSON)),
  };
}

