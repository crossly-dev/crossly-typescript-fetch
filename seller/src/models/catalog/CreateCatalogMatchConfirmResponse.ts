export interface CreateCatalogMatchConfirmResponse {
	ok?: boolean;
	inventoryItemId?: string;
	marketSkuId?: string;
}
export function CreateCatalogMatchConfirmResponseFromJSON(json: any): CreateCatalogMatchConfirmResponse {
	return CreateCatalogMatchConfirmResponseFromJSONTyped(json, false);
}
export function CreateCatalogMatchConfirmResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCatalogMatchConfirmResponse {
	if (json == null) return json;
	return {
		'ok': json['ok'] ?? undefined,
		'inventoryItemId': json['inventoryItemId'] ?? undefined,
		'marketSkuId': json['marketSkuId'] ?? undefined,
	};
}
export function CreateCatalogMatchConfirmResponseToJSON(value?: CreateCatalogMatchConfirmResponse | null): any {
	if (value == null) return value;
	return {
		'ok': value.ok,
		'inventoryItemId': value.inventoryItemId,
		'marketSkuId': value.marketSkuId,
	};
}
