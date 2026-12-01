import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldConventionManageResponseVenue {
  bookingId: string;
  name: string;
  size: GetWorldConventionManageResponseVenueSizeEnum;
  startsOn: string;
  endsOn: string;
  totalCents: number;
  rail: string;
  status: string;
}

export enum GetWorldConventionManageResponseVenueSizeEnum {
  HallS = 'hall_s',
  HallM = 'hall_m',
  HallL = 'hall_l',
  FullFloor = 'full_floor'
}

export function GetWorldConventionManageResponseVenueFromJSON(json: any): GetWorldConventionManageResponseVenue {
  return GetWorldConventionManageResponseVenueFromJSONTyped(json, false);
}

export function GetWorldConventionManageResponseVenueFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldConventionManageResponseVenue {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'bookingId': json['bookingId'],
    'name': json['name'],
    'size': json['size'],
    'startsOn': json['startsOn'],
    'endsOn': json['endsOn'],
    'totalCents': json['totalCents'],
    'rail': json['rail'],
    'status': json['status'],
  };
}

export function GetWorldConventionManageResponseVenueToJSON(value?: GetWorldConventionManageResponseVenue | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'bookingId': value.bookingId,
    'name': value.name,
    'size': value.size,
    'startsOn': value.startsOn,
    'endsOn': value.endsOn,
    'totalCents': value.totalCents,
    'rail': value.rail,
    'status': value.status,
  };
}

