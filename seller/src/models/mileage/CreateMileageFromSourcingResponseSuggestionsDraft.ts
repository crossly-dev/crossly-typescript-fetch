import { exists, mapValues } from '../../runtime.ts';
/**
 * A ready POST /api/mileage body (miles null when the two places were never driven between).
 */
export interface CreateMileageFromSourcingResponseSuggestionsDraft {
  date: string;
  purpose: string;
  miles?: number | null;
  roundTrip: boolean;
  fromPlaceId?: string | null;
  toPlaceId?: string | null;
  endLocation?: string | null;
  sourcingLogRef: string;
}

export function CreateMileageFromSourcingResponseSuggestionsDraftFromJSON(json: any): CreateMileageFromSourcingResponseSuggestionsDraft {
  return CreateMileageFromSourcingResponseSuggestionsDraftFromJSONTyped(json, false);
}

export function CreateMileageFromSourcingResponseSuggestionsDraftFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateMileageFromSourcingResponseSuggestionsDraft {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'date': json['date'],
    'purpose': json['purpose'],
    'miles': !exists(json, 'miles') ? undefined : json['miles'],
    'roundTrip': json['roundTrip'],
    'fromPlaceId': !exists(json, 'fromPlaceId') ? undefined : json['fromPlaceId'],
    'toPlaceId': !exists(json, 'toPlaceId') ? undefined : json['toPlaceId'],
    'endLocation': !exists(json, 'endLocation') ? undefined : json['endLocation'],
    'sourcingLogRef': json['sourcingLogRef'],
  };
}

export function CreateMileageFromSourcingResponseSuggestionsDraftToJSON(value?: CreateMileageFromSourcingResponseSuggestionsDraft | null): any {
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
    'roundTrip': value.roundTrip,
    'fromPlaceId': value.fromPlaceId,
    'toPlaceId': value.toPlaceId,
    'endLocation': value.endLocation,
    'sourcingLogRef': value.sourcingLogRef,
  };
}

