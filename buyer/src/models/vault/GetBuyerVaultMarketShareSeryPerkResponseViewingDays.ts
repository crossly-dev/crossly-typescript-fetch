import { exists, mapValues } from '../../runtime.ts';
import {
  GetBuyerVaultMarketShareSeryPerkResponseViewingDaysMyBooking,
  GetBuyerVaultMarketShareSeryPerkResponseViewingDaysMyBookingFromJSON,
  GetBuyerVaultMarketShareSeryPerkResponseViewingDaysMyBookingFromJSONTyped,
  GetBuyerVaultMarketShareSeryPerkResponseViewingDaysMyBookingToJSON,
} from './GetBuyerVaultMarketShareSeryPerkResponseViewingDaysMyBooking.ts';

export interface GetBuyerVaultMarketShareSeryPerkResponseViewingDays {
  id: string;
  startsAt: string;
  endsAt: string;
  location: string;
  capacity: number;
  guestsAllowed: number;
  placesLeft: number;
  status: GetBuyerVaultMarketShareSeryPerkResponseViewingDaysStatusEnum;
  note?: string | null;
  myBooking?: GetBuyerVaultMarketShareSeryPerkResponseViewingDaysMyBooking | null;
}

export enum GetBuyerVaultMarketShareSeryPerkResponseViewingDaysStatusEnum {
  Cancelled = 'cancelled',
  Open = 'open',
  Closed = 'closed'
}

export function GetBuyerVaultMarketShareSeryPerkResponseViewingDaysFromJSON(json: any): GetBuyerVaultMarketShareSeryPerkResponseViewingDays {
  return GetBuyerVaultMarketShareSeryPerkResponseViewingDaysFromJSONTyped(json, false);
}

export function GetBuyerVaultMarketShareSeryPerkResponseViewingDaysFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerVaultMarketShareSeryPerkResponseViewingDays {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'startsAt': json['startsAt'],
    'endsAt': json['endsAt'],
    'location': json['location'],
    'capacity': json['capacity'],
    'guestsAllowed': json['guestsAllowed'],
    'placesLeft': json['placesLeft'],
    'status': json['status'],
    'note': !exists(json, 'note') ? undefined : json['note'],
    'myBooking': !exists(json, 'myBooking') ? undefined : GetBuyerVaultMarketShareSeryPerkResponseViewingDaysMyBookingFromJSON(json['myBooking']),
  };
}

export function GetBuyerVaultMarketShareSeryPerkResponseViewingDaysToJSON(value?: GetBuyerVaultMarketShareSeryPerkResponseViewingDays | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'startsAt': value.startsAt,
    'endsAt': value.endsAt,
    'location': value.location,
    'capacity': value.capacity,
    'guestsAllowed': value.guestsAllowed,
    'placesLeft': value.placesLeft,
    'status': value.status,
    'note': value.note,
    'myBooking': GetBuyerVaultMarketShareSeryPerkResponseViewingDaysMyBookingToJSON(value.myBooking),
  };
}

