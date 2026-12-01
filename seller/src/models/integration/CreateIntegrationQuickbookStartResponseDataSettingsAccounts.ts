/** Role → account. Null = not chosen yet (the role's default is made or found on connect). */
export interface CreateIntegrationQuickbookStartResponseDataSettingsAccounts {
	sales?: { [key: string]: any; } | null;
	fees?: { [key: string]: any; } | null;
	cogs?: { [key: string]: any; } | null;
	shippingIncome?: { [key: string]: any; } | null;
	shippingExpense?: { [key: string]: any; } | null;
	clearing?: { [key: string]: any; } | null;
	inventoryAsset?: { [key: string]: any; } | null;
}
export function CreateIntegrationQuickbookStartResponseDataSettingsAccountsFromJSON(json: any): CreateIntegrationQuickbookStartResponseDataSettingsAccounts {
	return CreateIntegrationQuickbookStartResponseDataSettingsAccountsFromJSONTyped(json, false);
}
export function CreateIntegrationQuickbookStartResponseDataSettingsAccountsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateIntegrationQuickbookStartResponseDataSettingsAccounts {
	if (json == null) return json;
	return {
		'sales': json['sales'] ?? undefined,
		'fees': json['fees'] ?? undefined,
		'cogs': json['cogs'] ?? undefined,
		'shippingIncome': json['shippingIncome'] ?? undefined,
		'shippingExpense': json['shippingExpense'] ?? undefined,
		'clearing': json['clearing'] ?? undefined,
		'inventoryAsset': json['inventoryAsset'] ?? undefined,
	};
}
export function CreateIntegrationQuickbookStartResponseDataSettingsAccountsToJSON(value?: CreateIntegrationQuickbookStartResponseDataSettingsAccounts | null): any {
	if (value == null) return value;
	return {
		'sales': value.sales,
		'fees': value.fees,
		'cogs': value.cogs,
		'shippingIncome': value.shippingIncome,
		'shippingExpense': value.shippingExpense,
		'clearing': value.clearing,
		'inventoryAsset': value.inventoryAsset,
	};
}
