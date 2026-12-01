export interface ListVaultMarketSupplyDeclaredValuesItem {
	inventoryItemId: string;
}
export function ListVaultMarketSupplyDeclaredValuesItemFromJSON(json: any): ListVaultMarketSupplyDeclaredValuesItem {
	return ListVaultMarketSupplyDeclaredValuesItemFromJSONTyped(json, false);
}
export function ListVaultMarketSupplyDeclaredValuesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketSupplyDeclaredValuesItem {
	if (json == null) return json;
	return {
		'inventoryItemId': json['inventoryItemId'],
	};
}
export function ListVaultMarketSupplyDeclaredValuesItemToJSON(value?: ListVaultMarketSupplyDeclaredValuesItem | null): any {
	if (value == null) return value;
	return {
		'inventoryItemId': value.inventoryItemId,
	};
}
