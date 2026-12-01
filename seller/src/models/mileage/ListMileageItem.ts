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
	if (json == null) return json;
	return {
		'date': json['date'],
		'id': json['id'],
		'createdAt': (new Date(json['createdAt'])),
		'userId': json['userId'],
		'notes': json['notes'] ?? undefined,
		'purpose': json['purpose'],
		'miles': json['miles'],
		'startLocation': json['startLocation'] ?? undefined,
		'endLocation': json['endLocation'] ?? undefined,
		'clientEntryId': json['clientEntryId'] ?? undefined,
		'roundTrip': json['roundTrip'],
		'fromPlaceId': json['fromPlaceId'] ?? undefined,
		'toPlaceId': json['toPlaceId'] ?? undefined,
		'sourcingLogRef': json['sourcingLogRef'] ?? undefined,
		'seriesId': json['seriesId'] ?? undefined,
	};
}
export function ListMileageItemToJSON(value?: ListMileageItem | null): any {
	if (value == null) return value;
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
