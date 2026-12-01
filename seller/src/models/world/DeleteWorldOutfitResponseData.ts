export interface DeleteWorldOutfitResponseData {
	deleted: boolean;
}
export function DeleteWorldOutfitResponseDataFromJSON(json: any): DeleteWorldOutfitResponseData {
	return DeleteWorldOutfitResponseDataFromJSONTyped(json, false);
}
export function DeleteWorldOutfitResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteWorldOutfitResponseData {
	if (json == null) return json;
	return {
		'deleted': json['deleted'],
	};
}
export function DeleteWorldOutfitResponseDataToJSON(value?: DeleteWorldOutfitResponseData | null): any {
	if (value == null) return value;
	return {
		'deleted': value.deleted,
	};
}
