import { exists, mapValues } from '../../runtime.ts';
export interface ListMileageItem {
  date: string;
  id: string;
  createdAt: Date;
  userId: string;
  notes?: string | null;
  purpose: string;
  miles: string;
  startLocation?: string | null;
  endLocation?: string | null;
  clientEntryId?: string | null;
  roundTrip: boolean;
  fromPlaceId?: string | null;
  toPlaceId?: string | null;
  sourcingLogRef?: string | null;
  seriesId?: string | null;
}

export function ListMileageItemFromJSON(json: any): ListMileageItem {
  return ListMileageItemFromJSONTyped(json, false);
}

export function ListMileageItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListMileageItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'date': json['date'],
    'id': json['id'],
    'createdAt': (new Date(json['createdAt'])),
    'userId': json['userId'],
    'notes': !exists(json, 'notes') ? undefined : json['notes'],
    'purpose': json['purpose'],
    'miles': json['miles'],
    'startLocation': !exists(json, 'startLocation') ? undefined : json['startLocation'],
    'endLocation': !exists(json, 'endLocation') ? undefined : json['endLocation'],
    'clientEntryId': !exists(json, 'clientEntryId') ? undefined : json['clientEntryId'],
    'roundTrip': json['roundTrip'],
    'fromPlaceId': !exists(json, 'fromPlaceId') ? undefined : json['fromPlaceId'],
    'toPlaceId': !exists(json, 'toPlaceId') ? undefined : json['toPlaceId'],
    'sourcingLogRef': !exists(json, 'sourcingLogRef') ? undefined : json['sourcingLogRef'],
    'seriesId': !exists(json, 'seriesId') ? undefined : json['seriesId'],
  };
}

export function ListMileageItemToJSON(value?: ListMileageItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'date': value.date,
    'id': value.id,
    'createdAt': (value.createdAt.toISOString()),
    'userId': value.userId,
    'notes': value.notes,
    'purpose': value.purpose,
    'miles': value.miles,
    'startLocation': value.startLocation,
    'endLocation': value.endLocation,
    'clientEntryId': value.clientEntryId,
    'roundTrip': value.roundTrip,
    'fromPlaceId': value.fromPlaceId,
    'toPlaceId': value.toPlaceId,
    'sourcingLogRef': value.sourcingLogRef,
    'seriesId': value.seriesId,
  };
}

