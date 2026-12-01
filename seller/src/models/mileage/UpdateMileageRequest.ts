export interface UpdateMileageRequest {
	date?: string;
	/** One way when `roundTrip`; the trip's total otherwise. Optional when both places are given and driven before. */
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
	if (json == null) return json;
	return {
		'date': json['date'] ?? undefined,
		'miles': json['miles'] ?? undefined,
		'purpose': json['purpose'] ?? undefined,
		'startLocation': json['startLocation'] ?? undefined,
		'endLocation': json['endLocation'] ?? undefined,
		'notes': json['notes'] ?? undefined,
		'roundTrip': json['roundTrip'] ?? undefined,
		'fromPlaceId': json['fromPlaceId'] ?? undefined,
		'toPlaceId': json['toPlaceId'] ?? undefined,
		'sourcingLogRef': json['sourcingLogRef'] ?? undefined,
	};
}
export function UpdateMileageRequestToJSON(value?: UpdateMileageRequest | null): any {
	if (value == null) return value;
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
