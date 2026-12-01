export interface CreateWorldPlaceItemWantResponseData {
	wanted: boolean;
}
export function CreateWorldPlaceItemWantResponseDataFromJSON(json: any): CreateWorldPlaceItemWantResponseData {
	return CreateWorldPlaceItemWantResponseDataFromJSONTyped(json, false);
}
export function CreateWorldPlaceItemWantResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldPlaceItemWantResponseData {
	if (json == null) return json;
	return {
		'wanted': json['wanted'],
	};
}
export function CreateWorldPlaceItemWantResponseDataToJSON(value?: CreateWorldPlaceItemWantResponseData | null): any {
	if (value == null) return value;
	return {
		'wanted': value.wanted,
	};
}
