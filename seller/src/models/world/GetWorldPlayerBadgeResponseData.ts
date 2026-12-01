import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldBadgeMineResponseDataItems,
  GetWorldBadgeMineResponseDataItemsFromJSON,
  GetWorldBadgeMineResponseDataItemsFromJSONTyped,
  GetWorldBadgeMineResponseDataItemsToJSON,
} from './GetWorldBadgeMineResponseDataItems.ts';

export interface GetWorldPlayerBadgeResponseData {
  shown: boolean;
  items: Array<GetWorldBadgeMineResponseDataItems>;
}

export function GetWorldPlayerBadgeResponseDataFromJSON(json: any): GetWorldPlayerBadgeResponseData {
  return GetWorldPlayerBadgeResponseDataFromJSONTyped(json, false);
}

export function GetWorldPlayerBadgeResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldPlayerBadgeResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'shown': json['shown'],
    'items': ((json['items'] as Array<any>).map(GetWorldBadgeMineResponseDataItemsFromJSON)),
  };
}

export function GetWorldPlayerBadgeResponseDataToJSON(value?: GetWorldPlayerBadgeResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'shown': value.shown,
    'items': ((value.items as Array<any>).map(GetWorldBadgeMineResponseDataItemsToJSON)),
  };
}

