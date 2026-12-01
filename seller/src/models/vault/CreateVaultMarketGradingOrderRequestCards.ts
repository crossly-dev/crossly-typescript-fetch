export interface CreateVaultMarketGradingOrderRequestCards {
	source: CreateVaultMarketGradingOrderRequestCardsSourceEnum;
	declaredValueCents: number;
	vaultItemId?: string;
	inventoryItemId?: string;
	notes?: string | null;
	addOns?: Array<string>;
}
export enum CreateVaultMarketGradingOrderRequestCardsSourceEnum {
	Vault = 'vault',
	Inventory = 'inventory'
}
export function CreateVaultMarketGradingOrderRequestCardsFromJSON(json: any): CreateVaultMarketGradingOrderRequestCards {
	return CreateVaultMarketGradingOrderRequestCardsFromJSONTyped(json, false);
}
export function CreateVaultMarketGradingOrderRequestCardsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketGradingOrderRequestCards {
	if (json == null) return json;
	return {
		'source': json['source'],
		'declaredValueCents': json['declaredValueCents'],
		'vaultItemId': json['vaultItemId'] ?? undefined,
		'inventoryItemId': json['inventoryItemId'] ?? undefined,
		'notes': json['notes'] ?? undefined,
		'addOns': json['addOns'] ?? undefined,
	};
}
export function CreateVaultMarketGradingOrderRequestCardsToJSON(value?: CreateVaultMarketGradingOrderRequestCards | null): any {
	if (value == null) return value;
	return {
		'source': value.source,
		'declaredValueCents': value.declaredValueCents,
		'vaultItemId': value.vaultItemId,
		'inventoryItemId': value.inventoryItemId,
		'notes': value.notes,
		'addOns': value.addOns,
	};
}
