export interface CreateVaultMarketSupplySendRequestItems {
	inventoryItemId: string;
	condition?: CreateVaultMarketSupplySendRequestItemsConditionEnum;
	gradeKey?: string | null;
}
export enum CreateVaultMarketSupplySendRequestItemsConditionEnum {
	Ds = 'DS',
	Vnds = 'VNDS',
	Used = 'Used'
}
export function CreateVaultMarketSupplySendRequestItemsFromJSON(json: any): CreateVaultMarketSupplySendRequestItems {
	return CreateVaultMarketSupplySendRequestItemsFromJSONTyped(json, false);
}
export function CreateVaultMarketSupplySendRequestItemsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketSupplySendRequestItems {
	if (json == null) return json;
	return {
		'inventoryItemId': json['inventoryItemId'],
		'condition': json['condition'] ?? undefined,
		'gradeKey': json['gradeKey'] ?? undefined,
	};
}
export function CreateVaultMarketSupplySendRequestItemsToJSON(value?: CreateVaultMarketSupplySendRequestItems | null): any {
	if (value == null) return value;
	return {
		'inventoryItemId': value.inventoryItemId,
		'condition': value.condition,
		'gradeKey': value.gradeKey,
	};
}
