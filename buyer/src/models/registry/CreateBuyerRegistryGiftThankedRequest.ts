export interface CreateBuyerRegistryGiftThankedRequest {
	thanked: boolean;
}
export function CreateBuyerRegistryGiftThankedRequestFromJSON(json: any): CreateBuyerRegistryGiftThankedRequest {
	return CreateBuyerRegistryGiftThankedRequestFromJSONTyped(json, false);
}
export function CreateBuyerRegistryGiftThankedRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerRegistryGiftThankedRequest {
	if (json == null) return json;
	return {
		'thanked': json['thanked'],
	};
}
export function CreateBuyerRegistryGiftThankedRequestToJSON(value?: CreateBuyerRegistryGiftThankedRequest | null): any {
	if (value == null) return value;
	return {
		'thanked': value.thanked,
	};
}
