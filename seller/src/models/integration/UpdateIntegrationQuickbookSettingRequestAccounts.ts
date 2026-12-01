export interface UpdateIntegrationQuickbookSettingRequestAccounts {
	sales?: string | null;
	shippingIncome?: string | null;
	fees?: string | null;
	shippingExpense?: string | null;
	clearing?: string | null;
	cogs?: string | null;
	inventoryAsset?: string | null;
}
export function UpdateIntegrationQuickbookSettingRequestAccountsFromJSON(json: any): UpdateIntegrationQuickbookSettingRequestAccounts {
	return UpdateIntegrationQuickbookSettingRequestAccountsFromJSONTyped(json, false);
}
export function UpdateIntegrationQuickbookSettingRequestAccountsFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateIntegrationQuickbookSettingRequestAccounts {
	if (json == null) return json;
	return {
		'sales': json['sales'] ?? undefined,
		'shippingIncome': json['shippingIncome'] ?? undefined,
		'fees': json['fees'] ?? undefined,
		'shippingExpense': json['shippingExpense'] ?? undefined,
		'clearing': json['clearing'] ?? undefined,
		'cogs': json['cogs'] ?? undefined,
		'inventoryAsset': json['inventoryAsset'] ?? undefined,
	};
}
export function UpdateIntegrationQuickbookSettingRequestAccountsToJSON(value?: UpdateIntegrationQuickbookSettingRequestAccounts | null): any {
	if (value == null) return value;
	return {
		'sales': value.sales,
		'shippingIncome': value.shippingIncome,
		'fees': value.fees,
		'shippingExpense': value.shippingExpense,
		'clearing': value.clearing,
		'cogs': value.cogs,
		'inventoryAsset': value.inventoryAsset,
	};
}
