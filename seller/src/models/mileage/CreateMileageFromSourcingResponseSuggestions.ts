import { CreateMileageFromSourcingResponseSuggestionsDraft, CreateMileageFromSourcingResponseSuggestionsDraftFromJSON, CreateMileageFromSourcingResponseSuggestionsDraftToJSON } from './CreateMileageFromSourcingResponseSuggestionsDraft.ts';
export interface CreateMileageFromSourcingResponseSuggestions {
	sourcingLogRef: string;
	vendor: string;
	date: string;
	/** Set when a trip is already logged for this receipt. */
	tripId?: string | null;
	draft: CreateMileageFromSourcingResponseSuggestionsDraft;
}
export function CreateMileageFromSourcingResponseSuggestionsFromJSON(json: any): CreateMileageFromSourcingResponseSuggestions {
	return CreateMileageFromSourcingResponseSuggestionsFromJSONTyped(json, false);
}
export function CreateMileageFromSourcingResponseSuggestionsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateMileageFromSourcingResponseSuggestions {
	if (json == null) return json;
	return {
		'sourcingLogRef': json['sourcingLogRef'],
		'vendor': json['vendor'],
		'date': json['date'],
		'tripId': json['tripId'] ?? undefined,
		'draft': CreateMileageFromSourcingResponseSuggestionsDraftFromJSON(json['draft']),
	};
}
export function CreateMileageFromSourcingResponseSuggestionsToJSON(value?: CreateMileageFromSourcingResponseSuggestions | null): any {
	if (value == null) return value;
	return {
		'sourcingLogRef': value.sourcingLogRef,
		'vendor': value.vendor,
		'date': value.date,
		'tripId': value.tripId,
		'draft': CreateMileageFromSourcingResponseSuggestionsDraftToJSON(value.draft),
	};
}
