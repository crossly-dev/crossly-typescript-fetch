export interface UpdateBillingUsagePolicyRequest {
	atLimit: UpdateBillingUsagePolicyRequestAtLimitEnum;
}
export enum UpdateBillingUsagePolicyRequestAtLimitEnum {
	Notify = 'notify',
	PauseLowPriority = 'pause_low_priority'
}
export function UpdateBillingUsagePolicyRequestFromJSON(json: any): UpdateBillingUsagePolicyRequest {
	return UpdateBillingUsagePolicyRequestFromJSONTyped(json, false);
}
export function UpdateBillingUsagePolicyRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateBillingUsagePolicyRequest {
	if (json == null) return json;
	return {
		'atLimit': json['atLimit'],
	};
}
export function UpdateBillingUsagePolicyRequestToJSON(value?: UpdateBillingUsagePolicyRequest | null): any {
	if (value == null) return value;
	return {
		'atLimit': value.atLimit,
	};
}
