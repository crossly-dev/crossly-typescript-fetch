export interface CreateWorldJobShiftReleaseResponseData {
	released: boolean;
}
export function CreateWorldJobShiftReleaseResponseDataFromJSON(json: any): CreateWorldJobShiftReleaseResponseData {
	return CreateWorldJobShiftReleaseResponseDataFromJSONTyped(json, false);
}
export function CreateWorldJobShiftReleaseResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldJobShiftReleaseResponseData {
	if (json == null) return json;
	return {
		'released': json['released'],
	};
}
export function CreateWorldJobShiftReleaseResponseDataToJSON(value?: CreateWorldJobShiftReleaseResponseData | null): any {
	if (value == null) return value;
	return {
		'released': value.released,
	};
}
