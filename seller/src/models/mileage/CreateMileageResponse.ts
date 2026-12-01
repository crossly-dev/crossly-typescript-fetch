export interface CreateMileageResponse {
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
	occurrences: number;
}
export function CreateMileageResponseFromJSON(json: any): CreateMileageResponse {
	return CreateMileageResponseFromJSONTyped(json, false);
}
export function CreateMileageResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateMileageResponse {
	if (json == null) return json;
	return {
		'miles': json['miles'],
		'legMiles': json['legMiles'],
		'date': json['date'],
		'id': json['id'],
		'createdAt': (new Date(json['createdAt'])),
		'userId': json['userId'],
		'notes': json['notes'] ?? undefined,
		'purpose': json['purpose'],
		'startLocation': json['startLocation'] ?? undefined,
		'endLocation': json['endLocation'] ?? undefined,
		'clientEntryId': json['clientEntryId'] ?? undefined,
		'roundTrip': json['roundTrip'],
		'fromPlaceId': json['fromPlaceId'] ?? undefined,
		'toPlaceId': json['toPlaceId'] ?? undefined,
		'sourcingLogRef': json['sourcingLogRef'] ?? undefined,
		'seriesId': json['seriesId'] ?? undefined,
		'occurrences': json['occurrences'],
	};
}
export function CreateMileageResponseToJSON(value?: CreateMileageResponse | null): any {
	if (value == null) return value;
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
		'occurrences': value.occurrences,
	};
}
