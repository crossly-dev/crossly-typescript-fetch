import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldGameBadgeResponseDataItems,
  GetWorldGameBadgeResponseDataItemsFromJSON,
  GetWorldGameBadgeResponseDataItemsFromJSONTyped,
  GetWorldGameBadgeResponseDataItemsToJSON,
} from './GetWorldGameBadgeResponseDataItems.ts';

export interface GetWorldGameBadgeResponseData {
  items: Array<GetWorldGameBadgeResponseDataItems>;
  players: number;
  earned: number;
}

export function GetWorldGameBadgeResponseDataFromJSON(json: any): GetWorldGameBadgeResponseData {
  return GetWorldGameBadgeResponseDataFromJSONTyped(json, false);
}

export function GetWorldGameBadgeResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldGameBadgeResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'items': ((json['items'] as Array<any>).map(GetWorldGameBadgeResponseDataItemsFromJSON)),
    'players': json['players'],
    'earned': json['earned'],
  };
}

export function GetWorldGameBadgeResponseDataToJSON(value?: GetWorldGameBadgeResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'items': ((value.items as Array<any>).map(GetWorldGameBadgeResponseDataItemsToJSON)),
    'players': value.players,
    'earned': value.earned,
  };
}

