export interface CreateWorldOutfitRequest {
	name: string;
	appearance?: { [key: string]: any; };
}
export function CreateWorldOutfitRequestFromJSON(json: any): CreateWorldOutfitRequest {
	return CreateWorldOutfitRequestFromJSONTyped(json, false);
}
export function CreateWorldOutfitRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldOutfitRequest {
	if (json == null) return json;
	return {
		'name': json['name'],
		'appearance': json['appearance'] ?? undefined,
	};
}
export function CreateWorldOutfitRequestToJSON(value?: CreateWorldOutfitRequest | null): any {
	if (value == null) return value;
	return {
		'name': value.name,
		'appearance': value.appearance,
	};
}
