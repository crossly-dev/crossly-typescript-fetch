/** A ready POST /api/mileage body (miles null when the two places were never driven between). */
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
	if (json == null) return json;
	return {
		'date': json['date'],
		'purpose': json['purpose'],
		'miles': json['miles'] ?? undefined,
		'roundTrip': json['roundTrip'],
		'fromPlaceId': json['fromPlaceId'] ?? undefined,
		'toPlaceId': json['toPlaceId'] ?? undefined,
		'endLocation': json['endLocation'] ?? undefined,
		'sourcingLogRef': json['sourcingLogRef'],
	};
}
export function CreateMileageFromSourcingResponseSuggestionsDraftToJSON(value?: CreateMileageFromSourcingResponseSuggestionsDraft | null): any {
	if (value == null) return value;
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
