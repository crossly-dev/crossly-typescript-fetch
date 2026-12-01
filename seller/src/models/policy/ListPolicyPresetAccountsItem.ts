export interface ListPolicyPresetAccountsItem {
	platform: string;
	platformName: string;
	accountSlot?: number | null;
	connectionId?: string | null;
	label: string;
	/** Crossly can push a policy of this kind as the marketplace's own object (business policy, profile…). */
	managedPlatform: boolean;
	/** The marketplace's API lists its own policies, so one can be picked (eBay business policies). */
	listsMarketplacePolicies: boolean;
}
export function ListPolicyPresetAccountsItemFromJSON(json: any): ListPolicyPresetAccountsItem {
	return ListPolicyPresetAccountsItemFromJSONTyped(json, false);
}
export function ListPolicyPresetAccountsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListPolicyPresetAccountsItem {
	if (json == null) return json;
	return {
		'platform': json['platform'],
		'platformName': json['platformName'],
		'accountSlot': json['accountSlot'] ?? undefined,
		'connectionId': json['connectionId'] ?? undefined,
		'label': json['label'],
		'managedPlatform': json['managedPlatform'],
		'listsMarketplacePolicies': json['listsMarketplacePolicies'],
	};
}
export function ListPolicyPresetAccountsItemToJSON(value?: ListPolicyPresetAccountsItem | null): any {
	if (value == null) return value;
	return {
		'platform': value.platform,
		'platformName': value.platformName,
		'accountSlot': value.accountSlot,
		'connectionId': value.connectionId,
		'label': value.label,
		'managedPlatform': value.managedPlatform,
		'listsMarketplacePolicies': value.listsMarketplacePolicies,
	};
}
