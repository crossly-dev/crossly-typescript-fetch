/** PLAN_LIMITS with Infinity as null (JSON has no Infinity). */
export interface ListBillingPlansItemLimits {
	itemsPerMonth?: number | null;
	crosspostsPerMonth?: number | null;
	automationRules?: number | null;
	emailSaleDetection: boolean;
	aiEnhancements?: number | null;
	bulkActions: boolean;
	teamMode: boolean;
	/** Magic List photo identifications a month. */
	visionCallsPerMonth?: number | null;
	/** Connection addresses (region slots) included before the extra-account add-on. */
	includedAccounts: number;
}
export function ListBillingPlansItemLimitsFromJSON(json: any): ListBillingPlansItemLimits {
	return ListBillingPlansItemLimitsFromJSONTyped(json, false);
}
export function ListBillingPlansItemLimitsFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBillingPlansItemLimits {
	if (json == null) return json;
	return {
		'itemsPerMonth': json['itemsPerMonth'] ?? undefined,
		'crosspostsPerMonth': json['crosspostsPerMonth'] ?? undefined,
		'automationRules': json['automationRules'] ?? undefined,
		'emailSaleDetection': json['emailSaleDetection'],
		'aiEnhancements': json['aiEnhancements'] ?? undefined,
		'bulkActions': json['bulkActions'],
		'teamMode': json['teamMode'],
		'visionCallsPerMonth': json['visionCallsPerMonth'] ?? undefined,
		'includedAccounts': json['includedAccounts'],
	};
}
export function ListBillingPlansItemLimitsToJSON(value?: ListBillingPlansItemLimits | null): any {
	if (value == null) return value;
	return {
		'itemsPerMonth': value.itemsPerMonth,
		'crosspostsPerMonth': value.crosspostsPerMonth,
		'automationRules': value.automationRules,
		'emailSaleDetection': value.emailSaleDetection,
		'aiEnhancements': value.aiEnhancements,
		'bulkActions': value.bulkActions,
		'teamMode': value.teamMode,
		'visionCallsPerMonth': value.visionCallsPerMonth,
		'includedAccounts': value.includedAccounts,
	};
}
