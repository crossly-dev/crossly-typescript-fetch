export interface CreateBuyerRegistryGiftThankedResponseData {
	id: string;
	thanked: boolean;
}
export function CreateBuyerRegistryGiftThankedResponseDataFromJSON(json: any): CreateBuyerRegistryGiftThankedResponseData {
	return CreateBuyerRegistryGiftThankedResponseDataFromJSONTyped(json, false);
}
export function CreateBuyerRegistryGiftThankedResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerRegistryGiftThankedResponseData {
	if (json == null) return json;
	return {
		'id': json['id'],
		'thanked': json['thanked'],
	};
}
export function CreateBuyerRegistryGiftThankedResponseDataToJSON(value?: CreateBuyerRegistryGiftThankedResponseData | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'thanked': value.thanked,
	};
}
