import { exists, mapValues } from '../../runtime.ts';
import {
  GetInventoryStaleResponseDataItems,
  GetInventoryStaleResponseDataItemsFromJSON,
  GetInventoryStaleResponseDataItemsFromJSONTyped,
  GetInventoryStaleResponseDataItemsToJSON,
} from './GetInventoryStaleResponseDataItems.ts';

export interface GetInventoryStaleResponseData {
  items: Array<GetInventoryStaleResponseDataItems>;
  total: number;
  page: number;
  pageSize: number;
  /**
   * Known cost tied up in every stale listing (not just this page), in cents.
   */
  costTiedUpCents: number;
  /**
   * Stale listings with no known cost: their cost is not in costTiedUpCents.
   */
  costUnknownCount: number;
}

export function GetInventoryStaleResponseDataFromJSON(json: any): GetInventoryStaleResponseData {
  return GetInventoryStaleResponseDataFromJSONTyped(json, false);
}

export function GetInventoryStaleResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetInventoryStaleResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'items': ((json['items'] as Array<any>).map(GetInventoryStaleResponseDataItemsFromJSON)),
    'total': json['total'],
    'page': json['page'],
    'pageSize': json['pageSize'],
    'costTiedUpCents': json['costTiedUpCents'],
    'costUnknownCount': json['costUnknownCount'],
  };
}

export function GetInventoryStaleResponseDataToJSON(value?: GetInventoryStaleResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'items': ((value.items as Array<any>).map(GetInventoryStaleResponseDataItemsToJSON)),
    'total': value.total,
    'page': value.page,
    'pageSize': value.pageSize,
    'costTiedUpCents': value.costTiedUpCents,
    'costUnknownCount': value.costUnknownCount,
  };
}

