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
	if (json == null) return json;
	return {
		'date': json['date'],
		'purpose': json['purpose'],
		'miles': json['miles'] ?? undefined,
		'repeatWeeklyUntil': json['repeatWeeklyUntil'] ?? undefined,
		'clientEntryId': json['clientEntryId'] ?? undefined,
		'startLocation': json['startLocation'] ?? undefined,
		'endLocation': json['endLocation'] ?? undefined,
		'notes': json['notes'] ?? undefined,
		'roundTrip': json['roundTrip'] ?? undefined,
		'fromPlaceId': json['fromPlaceId'] ?? undefined,
		'toPlaceId': json['toPlaceId'] ?? undefined,
		'sourcingLogRef': json['sourcingLogRef'] ?? undefined,
	};
}
export function CreateMileageRequestToJSON(value?: CreateMileageRequest | null): any {
	if (value == null) return value;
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
