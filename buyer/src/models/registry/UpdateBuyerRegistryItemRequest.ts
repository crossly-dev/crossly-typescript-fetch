export interface UpdateBuyerRegistryItemRequest {
	desired: number;
}
export function UpdateBuyerRegistryItemRequestFromJSON(json: any): UpdateBuyerRegistryItemRequest {
	return UpdateBuyerRegistryItemRequestFromJSONTyped(json, false);
}
export function UpdateBuyerRegistryItemRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateBuyerRegistryItemRequest {
	if (json == null) return json;
	return {
		'desired': json['desired'],
	};
}
export function UpdateBuyerRegistryItemRequestToJSON(value?: UpdateBuyerRegistryItemRequest | null): any {
	if (value == null) return value;
	return {
		'desired': value.desired,
	};
}
