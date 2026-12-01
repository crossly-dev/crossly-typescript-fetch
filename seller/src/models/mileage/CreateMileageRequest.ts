import { exists, mapValues } from '../../runtime.ts';
export interface CreateMileageRequest {
  date: string;
  purpose: string;
  miles?: any | null;
  repeatWeeklyUntil?: string | null;
  clientEntryId?: string;
  startLocation?: string | null;
  endLocation?: string | null;
  notes?: string | null;
  roundTrip?: boolean;
  fromPlaceId?: string | null;
  toPlaceId?: string | null;
  sourcingLogRef?: string | null;
}

export function CreateMileageRequestFromJSON(json: any): CreateMileageRequest {
  return CreateMileageRequestFromJSONTyped(json, false);
}

export function CreateMileageRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateMileageRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'date': json['date'],
    'purpose': json['purpose'],
    'miles': !exists(json, 'miles') ? undefined : json['miles'],
    'repeatWeeklyUntil': !exists(json, 'repeatWeeklyUntil') ? undefined : json['repeatWeeklyUntil'],
    'clientEntryId': !exists(json, 'clientEntryId') ? undefined : json['clientEntryId'],
    'startLocation': !exists(json, 'startLocation') ? undefined : json['startLocation'],
    'endLocation': !exists(json, 'endLocation') ? undefined : json['endLocation'],
    'notes': !exists(json, 'notes') ? undefined : json['notes'],
    'roundTrip': !exists(json, 'roundTrip') ? undefined : json['roundTrip'],
    'fromPlaceId': !exists(json, 'fromPlaceId') ? undefined : json['fromPlaceId'],
    'toPlaceId': !exists(json, 'toPlaceId') ? undefined : json['toPlaceId'],
    'sourcingLogRef': !exists(json, 'sourcingLogRef') ? undefined : json['sourcingLogRef'],
  };
}

export function CreateMileageRequestToJSON(value?: CreateMileageRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'date': value.date,
    'purpose': value.purpose,
    'miles': value.miles,
    'repeatWeeklyUntil': value.repeatWeeklyUntil,
    'clientEntryId': value.clientEntryId,
    'startLocation': value.startLocation,
    'endLocation': value.endLocation,
    'notes': value.notes,
    'roundTrip': value.roundTrip,
    'fromPlaceId': value.fromPlaceId,
    'toPlaceId': value.toPlaceId,
    'sourcingLogRef': value.sourcingLogRef,
  };
}

