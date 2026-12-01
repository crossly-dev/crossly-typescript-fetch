import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketShareSeryResponsePerksViewingDays {
  id: string;
  startsAt: string;
  endsAt: string;
  location: string;
  capacity: number;
  guestsAllowed: number;
  placesLeft: number;
  status: GetVaultMarketShareSeryResponsePerksViewingDaysStatusEnum;
  note?: string | null;
  myBooking?: { [key: string]: any; } | null;
}

export enum GetVaultMarketShareSeryResponsePerksViewingDaysStatusEnum {
  Cancelled = 'cancelled',
  Open = 'open',
  Closed = 'closed'
}

export function GetVaultMarketShareSeryResponsePerksViewingDaysFromJSON(json: any): GetVaultMarketShareSeryResponsePerksViewingDays {
  return GetVaultMarketShareSeryResponsePerksViewingDaysFromJSONTyped(json, false);
}

export function GetVaultMarketShareSeryResponsePerksViewingDaysFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketShareSeryResponsePerksViewingDays {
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
    'myBooking': !exists(json, 'myBooking') ? undefined : json['myBooking'],
  };
}

export function GetVaultMarketShareSeryResponsePerksViewingDaysToJSON(value?: GetVaultMarketShareSeryResponsePerksViewingDays | null): any {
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
    'myBooking': value.myBooking,
  };
}

