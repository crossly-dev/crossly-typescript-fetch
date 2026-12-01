import { exists, mapValues } from '../../runtime.ts';
export interface UpdateMileageResponse {
  miles: number;
  legMiles: number;
  date: string;
  id: string;
  createdAt: Date;
  userId: string;
  notes?: string | null;
  purpose: string;
  startLocation?: string | null;
  endLocation?: string | null;
  clientEntryId?: string | null;
  roundTrip: boolean;
  fromPlaceId?: string | null;
  toPlaceId?: string | null;
  sourcingLogRef?: string | null;
  seriesId?: string | null;
}

export function UpdateMileageResponseFromJSON(json: any): UpdateMileageResponse {
  return UpdateMileageResponseFromJSONTyped(json, false);
}

export function UpdateMileageResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateMileageResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'miles': json['miles'],
    'legMiles': json['legMiles'],
    'date': json['date'],
    'id': json['id'],
    'createdAt': (new Date(json['createdAt'])),
    'userId': json['userId'],
    'notes': !exists(json, 'notes') ? undefined : json['notes'],
    'purpose': json['purpose'],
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

export function UpdateMileageResponseToJSON(value?: UpdateMileageResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'miles': value.miles,
    'legMiles': value.legMiles,
    'date': value.date,
    'id': value.id,
    'createdAt': (value.createdAt.toISOString()),
    'userId': value.userId,
    'notes': value.notes,
    'purpose': value.purpose,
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

