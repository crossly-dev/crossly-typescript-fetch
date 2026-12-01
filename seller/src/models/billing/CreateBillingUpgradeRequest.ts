export interface CreateBillingUpgradeRequest {
	tier: CreateBillingUpgradeRequestTierEnum;
	interval?: CreateBillingUpgradeRequestIntervalEnum;
	separate?: boolean;
}
export enum CreateBillingUpgradeRequestTierEnum {
	Starter = 'starter',
	Pro = 'pro',
	Business = 'business',
	Scale = 'scale'
}/**
*/
export enum CreateBillingUpgradeRequestIntervalEnum {
	Monthly = 'monthly',
	Yearly = 'yearly'
}
export function CreateBillingUpgradeRequestFromJSON(json: any): CreateBillingUpgradeRequest {
	return CreateBillingUpgradeRequestFromJSONTyped(json, false);
}
export function CreateBillingUpgradeRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBillingUpgradeRequest {
	if (json == null) return json;
	return {
		'tier': json['tier'],
		'interval': json['interval'] ?? undefined,
		'separate': json['separate'] ?? undefined,
	};
}
export function CreateBillingUpgradeRequestToJSON(value?: CreateBillingUpgradeRequest | null): any {
	if (value == null) return value;
	return {
		'tier': value.tier,
		'interval': value.interval,
		'separate': value.separate,
	};
}
