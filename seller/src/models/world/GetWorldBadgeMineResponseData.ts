import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldBadgeMineResponseDataItems,
  GetWorldBadgeMineResponseDataItemsFromJSON,
  GetWorldBadgeMineResponseDataItemsFromJSONTyped,
  GetWorldBadgeMineResponseDataItemsToJSON,
} from './GetWorldBadgeMineResponseDataItems.ts';

export interface GetWorldBadgeMineResponseData {
  showOnProfile: boolean;
  items: Array<GetWorldBadgeMineResponseDataItems>;
}

export function GetWorldBadgeMineResponseDataFromJSON(json: any): GetWorldBadgeMineResponseData {
  return GetWorldBadgeMineResponseDataFromJSONTyped(json, false);
}

export function GetWorldBadgeMineResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldBadgeMineResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'showOnProfile': json['showOnProfile'],
    'items': ((json['items'] as Array<any>).map(GetWorldBadgeMineResponseDataItemsFromJSON)),
  };
}

export function GetWorldBadgeMineResponseDataToJSON(value?: GetWorldBadgeMineResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'showOnProfile': value.showOnProfile,
    'items': ((value.items as Array<any>).map(GetWorldBadgeMineResponseDataItemsToJSON)),
  };
}

