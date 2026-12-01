import { exists, mapValues } from '../../runtime.ts';
import {
  GetBuyerListingBoughtTogetherResponseDataItems,
  GetBuyerListingBoughtTogetherResponseDataItemsFromJSON,
  GetBuyerListingBoughtTogetherResponseDataItemsFromJSONTyped,
  GetBuyerListingBoughtTogetherResponseDataItemsToJSON,
} from './GetBuyerListingBoughtTogetherResponseDataItems.ts';

export interface GetBuyerListingBoughtTogetherResponseData {
  mode: string;
  items: Array<GetBuyerListingBoughtTogetherResponseDataItems>;
  bundleDiscountBps: number;
}

export function GetBuyerListingBoughtTogetherResponseDataFromJSON(json: any): GetBuyerListingBoughtTogetherResponseData {
  return GetBuyerListingBoughtTogetherResponseDataFromJSONTyped(json, false);
}

export function GetBuyerListingBoughtTogetherResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerListingBoughtTogetherResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'mode': json['mode'],
    'items': ((json['items'] as Array<any>).map(GetBuyerListingBoughtTogetherResponseDataItemsFromJSON)),
    'bundleDiscountBps': json['bundleDiscountBps'],
  };
}

export function GetBuyerListingBoughtTogetherResponseDataToJSON(value?: GetBuyerListingBoughtTogetherResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'mode': value.mode,
    'items': ((value.items as Array<any>).map(GetBuyerListingBoughtTogetherResponseDataItemsToJSON)),
    'bundleDiscountBps': value.bundleDiscountBps,
  };
}

