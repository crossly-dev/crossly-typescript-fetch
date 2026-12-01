export interface GetVaultMarketHoldingInventoryItemResponse {
	inventoryItemId?: string | null;
}
export function GetVaultMarketHoldingInventoryItemResponseFromJSON(json: any): GetVaultMarketHoldingInventoryItemResponse {
	return GetVaultMarketHoldingInventoryItemResponseFromJSONTyped(json, false);
}
export function GetVaultMarketHoldingInventoryItemResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketHoldingInventoryItemResponse {
	if (json == null) return json;
	return {
		'inventoryItemId': json['inventoryItemId'] ?? undefined,
	};
}
export function GetVaultMarketHoldingInventoryItemResponseToJSON(value?: GetVaultMarketHoldingInventoryItemResponse | null): any {
	if (value == null) return value;
	return {
		'inventoryItemId': value.inventoryItemId,
	};
}
