export interface CreateVaultMarketSupplySendInResponseOneOf1Created {
	inventoryItemId: string;
	depositId: string;
	vaultItemId: string;
	bookKey: string;
}
export function CreateVaultMarketSupplySendInResponseOneOf1CreatedFromJSON(json: any): CreateVaultMarketSupplySendInResponseOneOf1Created {
	return CreateVaultMarketSupplySendInResponseOneOf1CreatedFromJSONTyped(json, false);
}
export function CreateVaultMarketSupplySendInResponseOneOf1CreatedFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketSupplySendInResponseOneOf1Created {
	if (json == null) return json;
	return {
		'inventoryItemId': json['inventoryItemId'],
		'depositId': json['depositId'],
		'vaultItemId': json['vaultItemId'],
		'bookKey': json['bookKey'],
	};
}
export function CreateVaultMarketSupplySendInResponseOneOf1CreatedToJSON(value?: CreateVaultMarketSupplySendInResponseOneOf1Created | null): any {
	if (value == null) return value;
	return {
		'inventoryItemId': value.inventoryItemId,
		'depositId': value.depositId,
		'vaultItemId': value.vaultItemId,
		'bookKey': value.bookKey,
	};
}
