export interface UpdatePolicyPresetApplicationRequestApplications {
	platform: string;
	/** push = "Use this policy"; marketplace = "Use the marketplace's own setting"; off = pricing not applied. */
	mode: UpdatePolicyPresetApplicationRequestApplicationsModeEnum;
	/** Cookie-track account slot; null with no connectionId = every account on the platform. */
	accountSlot?: number | null;
	/** API-track account (platform_connections id). */
	connectionId?: string | null;
	/** "Default for this marketplace" (listing kinds only). */
	isDefault?: boolean;
	/** eBay only, with mode marketplace: the seller's own business policy to use. */
	marketplacePolicyId?: string | null;
	marketplacePolicyName?: string | null;
}
export enum UpdatePolicyPresetApplicationRequestApplicationsModeEnum {
	Push = 'push',
	Off = 'off',
	Marketplace = 'marketplace'
}
export function UpdatePolicyPresetApplicationRequestApplicationsFromJSON(json: any): UpdatePolicyPresetApplicationRequestApplications {
	return UpdatePolicyPresetApplicationRequestApplicationsFromJSONTyped(json, false);
}
export function UpdatePolicyPresetApplicationRequestApplicationsFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdatePolicyPresetApplicationRequestApplications {
	if (json == null) return json;
	return {
		'platform': json['platform'],
		'mode': json['mode'],
		'accountSlot': json['accountSlot'] ?? undefined,
		'connectionId': json['connectionId'] ?? undefined,
		'isDefault': json['isDefault'] ?? undefined,
		'marketplacePolicyId': json['marketplacePolicyId'] ?? undefined,
		'marketplacePolicyName': json['marketplacePolicyName'] ?? undefined,
	};
}
export function UpdatePolicyPresetApplicationRequestApplicationsToJSON(value?: UpdatePolicyPresetApplicationRequestApplications | null): any {
	if (value == null) return value;
	return {
		'platform': value.platform,
		'mode': value.mode,
		'accountSlot': value.accountSlot,
		'connectionId': value.connectionId,
		'isDefault': value.isDefault,
		'marketplacePolicyId': value.marketplacePolicyId,
		'marketplacePolicyName': value.marketplacePolicyName,
	};
}
