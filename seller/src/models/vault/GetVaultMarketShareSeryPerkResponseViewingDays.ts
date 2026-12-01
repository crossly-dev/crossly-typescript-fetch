import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketShareSeryPerkResponseViewingDaysMyBooking,
  GetVaultMarketShareSeryPerkResponseViewingDaysMyBookingFromJSON,
  GetVaultMarketShareSeryPerkResponseViewingDaysMyBookingFromJSONTyped,
  GetVaultMarketShareSeryPerkResponseViewingDaysMyBookingToJSON,
} from './GetVaultMarketShareSeryPerkResponseViewingDaysMyBooking.ts';

export interface GetVaultMarketShareSeryPerkResponseViewingDays {
  id: string;
  startsAt: string;
  endsAt: string;
  location: string;
  capacity: number;
  guestsAllowed: number;
  placesLeft: number;
  status: GetVaultMarketShareSeryPerkResponseViewingDaysStatusEnum;
  note?: string | null;
  myBooking?: GetVaultMarketShareSeryPerkResponseViewingDaysMyBooking | null;
}

export enum GetVaultMarketShareSeryPerkResponseViewingDaysStatusEnum {
  Cancelled = 'cancelled',
  Open = 'open',
  Closed = 'closed'
}

export function GetVaultMarketShareSeryPerkResponseViewingDaysFromJSON(json: any): GetVaultMarketShareSeryPerkResponseViewingDays {
  return GetVaultMarketShareSeryPerkResponseViewingDaysFromJSONTyped(json, false);
}

export function GetVaultMarketShareSeryPerkResponseViewingDaysFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketShareSeryPerkResponseViewingDays {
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
    'myBooking': !exists(json, 'myBooking') ? undefined : GetVaultMarketShareSeryPerkResponseViewingDaysMyBookingFromJSON(json['myBooking']),
  };
}

export function GetVaultMarketShareSeryPerkResponseViewingDaysToJSON(value?: GetVaultMarketShareSeryPerkResponseViewingDays | null): any {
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
    'myBooking': GetVaultMarketShareSeryPerkResponseViewingDaysMyBookingToJSON(value.myBooking),
  };
}

