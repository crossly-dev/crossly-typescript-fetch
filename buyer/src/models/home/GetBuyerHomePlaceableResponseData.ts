import { exists, mapValues } from '../../runtime.ts';
import {
  GetBuyerHomePlaceableResponseDataItems,
  GetBuyerHomePlaceableResponseDataItemsFromJSON,
  GetBuyerHomePlaceableResponseDataItemsFromJSONTyped,
  GetBuyerHomePlaceableResponseDataItemsToJSON,
} from './GetBuyerHomePlaceableResponseDataItems.ts';

export interface GetBuyerHomePlaceableResponseData {
  items: Array<GetBuyerHomePlaceableResponseDataItems>;
  furniture: Array<GetBuyerHomePlaceableResponseDataItems>;
}

export function GetBuyerHomePlaceableResponseDataFromJSON(json: any): GetBuyerHomePlaceableResponseData {
  return GetBuyerHomePlaceableResponseDataFromJSONTyped(json, false);
}

export function GetBuyerHomePlaceableResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerHomePlaceableResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'items': ((json['items'] as Array<any>).map(GetBuyerHomePlaceableResponseDataItemsFromJSON)),
    'furniture': ((json['furniture'] as Array<any>).map(GetBuyerHomePlaceableResponseDataItemsFromJSON)),
  };
}

export function GetBuyerHomePlaceableResponseDataToJSON(value?: GetBuyerHomePlaceableResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'items': ((value.items as Array<any>).map(GetBuyerHomePlaceableResponseDataItemsToJSON)),
    'furniture': ((value.furniture as Array<any>).map(GetBuyerHomePlaceableResponseDataItemsToJSON)),
  };
}

