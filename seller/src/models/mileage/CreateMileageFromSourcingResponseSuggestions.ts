import { exists, mapValues } from '../../runtime.ts';
import {
  CreateMileageFromSourcingResponseSuggestionsDraft,
  CreateMileageFromSourcingResponseSuggestionsDraftFromJSON,
  CreateMileageFromSourcingResponseSuggestionsDraftFromJSONTyped,
  CreateMileageFromSourcingResponseSuggestionsDraftToJSON,
} from './CreateMileageFromSourcingResponseSuggestionsDraft.ts';

export interface CreateMileageFromSourcingResponseSuggestions {
  sourcingLogRef: string;
  vendor: string;
  date: string;
  /**
   * Set when a trip is already logged for this receipt.
   */
  tripId?: string | null;
  draft: CreateMileageFromSourcingResponseSuggestionsDraft;
}

export function CreateMileageFromSourcingResponseSuggestionsFromJSON(json: any): CreateMileageFromSourcingResponseSuggestions {
  return CreateMileageFromSourcingResponseSuggestionsFromJSONTyped(json, false);
}

export function CreateMileageFromSourcingResponseSuggestionsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateMileageFromSourcingResponseSuggestions {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'sourcingLogRef': json['sourcingLogRef'],
    'vendor': json['vendor'],
    'date': json['date'],
    'tripId': !exists(json, 'tripId') ? undefined : json['tripId'],
    'draft': CreateMileageFromSourcingResponseSuggestionsDraftFromJSON(json['draft']),
  };
}

export function CreateMileageFromSourcingResponseSuggestionsToJSON(value?: CreateMileageFromSourcingResponseSuggestions | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'sourcingLogRef': value.sourcingLogRef,
    'vendor': value.vendor,
    'date': value.date,
    'tripId': value.tripId,
    'draft': CreateMileageFromSourcingResponseSuggestionsDraftToJSON(value.draft),
  };
}

