import { exists } from '../../runtime.ts';
export interface GetBillingUsageResponseDataLimits {
	key?: GetBillingUsageResponseDataLimitsKeyEnum;
	label?: string;
	used?: number;
	limit?: number | null;
	atLimit?: boolean;
	overLimit?: boolean;
	upgradeTier?: string | null;
	resetsAt?: Date | null;
}
export enum GetBillingUsageResponseDataLimitsKeyEnum {
	ItemsPerMonth = 'itemsPerMonth',
	CrosspostsPerMonth = 'crosspostsPerMonth',
	AutomationRules = 'automationRules',
	AiEnhancements = 'aiEnhancements',
	VisionCallsPerMonth = 'visionCallsPerMonth',
	Accounts = 'accounts'
}
export function GetBillingUsageResponseDataLimitsFromJSON(json: any): GetBillingUsageResponseDataLimits {
	return GetBillingUsageResponseDataLimitsFromJSONTyped(json, false);
}
export function GetBillingUsageResponseDataLimitsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBillingUsageResponseDataLimits {
	if (json == null) return json;
	return {
		'key': json['key'] ?? undefined,
		'label': json['label'] ?? undefined,
		'used': json['used'] ?? undefined,
		'limit': json['limit'] ?? undefined,
		'atLimit': json['atLimit'] ?? undefined,
		'overLimit': json['overLimit'] ?? undefined,
		'upgradeTier': json['upgradeTier'] ?? undefined,
		'resetsAt': !exists(json, 'resetsAt') ? undefined : (json['resetsAt'] === null ? null : new Date(json['resetsAt'])),
	};
}
export function GetBillingUsageResponseDataLimitsToJSON(value?: GetBillingUsageResponseDataLimits | null): any {
	if (value == null) return value;
	return {
		'key': value.key,
		'label': value.label,
		'used': value.used,
		'limit': value.limit,
		'atLimit': value.atLimit,
		'overLimit': value.overLimit,
		'upgradeTier': value.upgradeTier,
		'resetsAt': value.resetsAt === undefined ? undefined : (value.resetsAt === null ? null : value.resetsAt.toISOString()),
	};
}
