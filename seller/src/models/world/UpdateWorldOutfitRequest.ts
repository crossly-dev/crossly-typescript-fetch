export interface UpdateWorldOutfitRequest {
	name: string;
}
export function UpdateWorldOutfitRequestFromJSON(json: any): UpdateWorldOutfitRequest {
	return UpdateWorldOutfitRequestFromJSONTyped(json, false);
}
export function UpdateWorldOutfitRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldOutfitRequest {
	if (json == null) return json;
	return {
		'name': json['name'],
	};
}
export function UpdateWorldOutfitRequestToJSON(value?: UpdateWorldOutfitRequest | null): any {
	if (value == null) return value;
	return {
		'name': value.name,
	};
}
