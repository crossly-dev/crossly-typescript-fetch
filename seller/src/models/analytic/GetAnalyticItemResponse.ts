import { exists, mapValues } from '../../runtime.ts';
import {
  GetAnalyticItemResponseItems,
  GetAnalyticItemResponseItemsFromJSON,
  GetAnalyticItemResponseItemsFromJSONTyped,
  GetAnalyticItemResponseItemsToJSON,
} from './GetAnalyticItemResponseItems.ts';

export interface GetAnalyticItemResponse {
  items: Array<GetAnalyticItemResponseItems>;
  total: number;
  page: number;
  limit: number;
}

export function GetAnalyticItemResponseFromJSON(json: any): GetAnalyticItemResponse {
  return GetAnalyticItemResponseFromJSONTyped(json, false);
}

export function GetAnalyticItemResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticItemResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'items': ((json['items'] as Array<any>).map(GetAnalyticItemResponseItemsFromJSON)),
    'total': json['total'],
    'page': json['page'],
    'limit': json['limit'],
  };
}

export function GetAnalyticItemResponseToJSON(value?: GetAnalyticItemResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'items': ((value.items as Array<any>).map(GetAnalyticItemResponseItemsToJSON)),
    'total': value.total,
    'page': value.page,
    'limit': value.limit,
  };
}

