export interface GetVaultMarketPredictionAccountResponseEligibility {
	ok: boolean;
	reason?: string | null;
	code: GetVaultMarketPredictionAccountResponseEligibilityCodeEnum;
}
export enum GetVaultMarketPredictionAccountResponseEligibilityCodeEnum {
	Region = 'region',
	Age = 'age',
	Ok = 'ok',
	Excluded = 'excluded',
	AgeUnknown = 'age_unknown'
}
export function GetVaultMarketPredictionAccountResponseEligibilityFromJSON(json: any): GetVaultMarketPredictionAccountResponseEligibility {
	return GetVaultMarketPredictionAccountResponseEligibilityFromJSONTyped(json, false);
}
export function GetVaultMarketPredictionAccountResponseEligibilityFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketPredictionAccountResponseEligibility {
	if (json == null) return json;
	return {
		'ok': json['ok'],
		'reason': json['reason'] ?? undefined,
		'code': json['code'],
	};
}
export function GetVaultMarketPredictionAccountResponseEligibilityToJSON(value?: GetVaultMarketPredictionAccountResponseEligibility | null): any {
	if (value == null) return value;
	return {
		'ok': value.ok,
		'reason': value.reason,
		'code': value.code,
	};
}
