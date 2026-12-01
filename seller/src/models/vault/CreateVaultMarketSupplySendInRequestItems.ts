export interface CreateVaultMarketSupplySendInRequestItems {
	inventoryItemId: string;
	declaredValueCents?: number | null;
}
export function CreateVaultMarketSupplySendInRequestItemsFromJSON(json: any): CreateVaultMarketSupplySendInRequestItems {
	return CreateVaultMarketSupplySendInRequestItemsFromJSONTyped(json, false);
}
export function CreateVaultMarketSupplySendInRequestItemsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketSupplySendInRequestItems {
	if (json == null) return json;
	return {
		'inventoryItemId': json['inventoryItemId'],
		'declaredValueCents': json['declaredValueCents'] ?? undefined,
	};
}
export function CreateVaultMarketSupplySendInRequestItemsToJSON(value?: CreateVaultMarketSupplySendInRequestItems | null): any {
	if (value == null) return value;
	return {
		'inventoryItemId': value.inventoryItemId,
		'declaredValueCents': value.declaredValueCents,
	};
}
