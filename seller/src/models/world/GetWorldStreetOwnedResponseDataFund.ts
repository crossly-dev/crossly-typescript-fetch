import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldStreetFundResponseDataNext,
  GetWorldStreetFundResponseDataNextFromJSON,
  GetWorldStreetFundResponseDataNextFromJSONTyped,
  GetWorldStreetFundResponseDataNextToJSON,
} from './GetWorldStreetFundResponseDataNext.ts';
import {
  GetWorldStreetOwnedResponseDataFundTiers,
  GetWorldStreetOwnedResponseDataFundTiersFromJSON,
  GetWorldStreetOwnedResponseDataFundTiersFromJSONTyped,
  GetWorldStreetOwnedResponseDataFundTiersToJSON,
} from './GetWorldStreetOwnedResponseDataFundTiers.ts';
import {
  GetWorldStreetOwnedResponseDataFundUnlockedItem,
  GetWorldStreetOwnedResponseDataFundUnlockedItemFromJSON,
  GetWorldStreetOwnedResponseDataFundUnlockedItemFromJSONTyped,
  GetWorldStreetOwnedResponseDataFundUnlockedItemToJSON,
} from './GetWorldStreetOwnedResponseDataFundUnlockedItem.ts';

export interface GetWorldStreetOwnedResponseDataFund {
  tiers: Array<GetWorldStreetOwnedResponseDataFundTiers>;
  windowDays: number;
  cents: number;
  unlocked: Array<GetWorldStreetOwnedResponseDataFundUnlockedItem>;
  next?: GetWorldStreetFundResponseDataNext | null;
}

export function GetWorldStreetOwnedResponseDataFundFromJSON(json: any): GetWorldStreetOwnedResponseDataFund {
  return GetWorldStreetOwnedResponseDataFundFromJSONTyped(json, false);
}

export function GetWorldStreetOwnedResponseDataFundFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldStreetOwnedResponseDataFund {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'tiers': ((json['tiers'] as Array<any>).map(GetWorldStreetOwnedResponseDataFundTiersFromJSON)),
    'windowDays': json['windowDays'],
    'cents': json['cents'],
    'unlocked': ((json['unlocked'] as Array<any>).map(GetWorldStreetOwnedResponseDataFundUnlockedItemFromJSON)),
    'next': !exists(json, 'next') ? undefined : GetWorldStreetFundResponseDataNextFromJSON(json['next']),
  };
}

export function GetWorldStreetOwnedResponseDataFundToJSON(value?: GetWorldStreetOwnedResponseDataFund | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'tiers': ((value.tiers as Array<any>).map(GetWorldStreetOwnedResponseDataFundTiersToJSON)),
    'windowDays': value.windowDays,
    'cents': value.cents,
    'unlocked': ((value.unlocked as Array<any>).map(GetWorldStreetOwnedResponseDataFundUnlockedItemToJSON)),
    'next': GetWorldStreetFundResponseDataNextToJSON(value.next),
  };
}

