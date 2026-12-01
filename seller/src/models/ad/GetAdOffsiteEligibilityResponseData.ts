export interface GetAdOffsiteEligibilityResponseData {
	eligible: boolean;
	reason?: GetAdOffsiteEligibilityResponseDataReasonEnum;
}
export enum GetAdOffsiteEligibilityResponseDataReasonEnum {
	NotOptedIn = 'not_opted_in',
	AutoPaused = 'auto_paused',
	NetworkNotAllowed = 'network_not_allowed',
	CategoryNotAllowlisted = 'category_not_allowlisted',
	NoAdapter = 'no_adapter',
	NoBudget = 'no_budget'
}
export function GetAdOffsiteEligibilityResponseDataFromJSON(json: any): GetAdOffsiteEligibilityResponseData {
	return GetAdOffsiteEligibilityResponseDataFromJSONTyped(json, false);
}
export function GetAdOffsiteEligibilityResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAdOffsiteEligibilityResponseData {
	if (json == null) return json;
	return {
		'eligible': json['eligible'],
		'reason': json['reason'] ?? undefined,
	};
}
export function GetAdOffsiteEligibilityResponseDataToJSON(value?: GetAdOffsiteEligibilityResponseData | null): any {
	if (value == null) return value;
	return {
		'eligible': value.eligible,
		'reason': value.reason,
	};
}
