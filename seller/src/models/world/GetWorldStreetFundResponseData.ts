import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldStreetFundResponseDataNext,
  GetWorldStreetFundResponseDataNextFromJSON,
  GetWorldStreetFundResponseDataNextFromJSONTyped,
  GetWorldStreetFundResponseDataNextToJSON,
} from './GetWorldStreetFundResponseDataNext.ts';
import {
  GetWorldStreetFundResponseDataUnlockedItem,
  GetWorldStreetFundResponseDataUnlockedItemFromJSON,
  GetWorldStreetFundResponseDataUnlockedItemFromJSONTyped,
  GetWorldStreetFundResponseDataUnlockedItemToJSON,
} from './GetWorldStreetFundResponseDataUnlockedItem.ts';

export interface GetWorldStreetFundResponseData {
  cents: number;
  windowDays: number;
  unlocked: Array<GetWorldStreetFundResponseDataUnlockedItem>;
  next?: GetWorldStreetFundResponseDataNext | null;
}

export function GetWorldStreetFundResponseDataFromJSON(json: any): GetWorldStreetFundResponseData {
  return GetWorldStreetFundResponseDataFromJSONTyped(json, false);
}

export function GetWorldStreetFundResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldStreetFundResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'cents': json['cents'],
    'windowDays': json['windowDays'],
    'unlocked': ((json['unlocked'] as Array<any>).map(GetWorldStreetFundResponseDataUnlockedItemFromJSON)),
    'next': !exists(json, 'next') ? undefined : GetWorldStreetFundResponseDataNextFromJSON(json['next']),
  };
}

export function GetWorldStreetFundResponseDataToJSON(value?: GetWorldStreetFundResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'cents': value.cents,
    'windowDays': value.windowDays,
    'unlocked': ((value.unlocked as Array<any>).map(GetWorldStreetFundResponseDataUnlockedItemToJSON)),
    'next': GetWorldStreetFundResponseDataNextToJSON(value.next),
  };
}

