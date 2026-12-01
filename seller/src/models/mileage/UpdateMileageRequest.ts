import { exists, mapValues } from '../../runtime.ts';
export interface UpdateMileageRequest {
  date?: string;
  /**
   * One way when `roundTrip`; the trip's total otherwise. Optional when both places are given and driven before.
   */
  miles?: any | null;
  purpose?: string;
  startLocation?: string | null;
  endLocation?: string | null;
  notes?: string | null;
  roundTrip?: boolean;
  fromPlaceId?: string | null;
  toPlaceId?: string | null;
  sourcingLogRef?: string | null;
}

export function UpdateMileageRequestFromJSON(json: any): UpdateMileageRequest {
  return UpdateMileageRequestFromJSONTyped(json, false);
}

export function UpdateMileageRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateMileageRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'date': !exists(json, 'date') ? undefined : json['date'],
    'miles': !exists(json, 'miles') ? undefined : json['miles'],
    'purpose': !exists(json, 'purpose') ? undefined : json['purpose'],
    'startLocation': !exists(json, 'startLocation') ? undefined : json['startLocation'],
    'endLocation': !exists(json, 'endLocation') ? undefined : json['endLocation'],
    'notes': !exists(json, 'notes') ? undefined : json['notes'],
    'roundTrip': !exists(json, 'roundTrip') ? undefined : json['roundTrip'],
    'fromPlaceId': !exists(json, 'fromPlaceId') ? undefined : json['fromPlaceId'],
    'toPlaceId': !exists(json, 'toPlaceId') ? undefined : json['toPlaceId'],
    'sourcingLogRef': !exists(json, 'sourcingLogRef') ? undefined : json['sourcingLogRef'],
  };
}

export function UpdateMileageRequestToJSON(value?: UpdateMileageRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'date': value.date,
    'miles': value.miles,
    'purpose': value.purpose,
    'startLocation': value.startLocation,
    'endLocation': value.endLocation,
    'notes': value.notes,
    'roundTrip': value.roundTrip,
    'fromPlaceId': value.fromPlaceId,
    'toPlaceId': value.toPlaceId,
    'sourcingLogRef': value.sourcingLogRef,
  };
}

