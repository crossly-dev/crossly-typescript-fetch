export interface ListVaultMarketSupplyEligibilityItem {
	inventoryItemId: string;
	title?: string | null;
	eligible: boolean;
	reason: any | null;
	code?: string;
}
export function ListVaultMarketSupplyEligibilityItemFromJSON(json: any): ListVaultMarketSupplyEligibilityItem {
	return ListVaultMarketSupplyEligibilityItemFromJSONTyped(json, false);
}
export function ListVaultMarketSupplyEligibilityItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketSupplyEligibilityItem {
	if (json == null) return json;
	return {
		'inventoryItemId': json['inventoryItemId'],
		'title': json['title'] ?? undefined,
		'eligible': json['eligible'],
		'reason': json['reason'],
		'code': json['code'] ?? undefined,
	};
}
export function ListVaultMarketSupplyEligibilityItemToJSON(value?: ListVaultMarketSupplyEligibilityItem | null): any {
	if (value == null) return value;
	return {
		'inventoryItemId': value.inventoryItemId,
		'title': value.title,
		'eligible': value.eligible,
		'reason': value.reason,
		'code': value.code,
	};
}
