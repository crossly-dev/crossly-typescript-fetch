export interface GetCbxSubjectStakeResponseData {
	balanceBaseUnits: string;
	stakedBaseUnits: string;
	availableBaseUnits: string;
	tierSlug?: string | null;
	feeDiscountBps: number;
	earnBoostBps: number;
	status?: string | null;
	unlocksAt?: string | null;
}
export function GetCbxSubjectStakeResponseDataFromJSON(json: any): GetCbxSubjectStakeResponseData {
	return GetCbxSubjectStakeResponseDataFromJSONTyped(json, false);
}
export function GetCbxSubjectStakeResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCbxSubjectStakeResponseData {
	if (json == null) return json;
	return {
		'balanceBaseUnits': json['balanceBaseUnits'],
		'stakedBaseUnits': json['stakedBaseUnits'],
		'availableBaseUnits': json['availableBaseUnits'],
		'tierSlug': json['tierSlug'] ?? undefined,
		'feeDiscountBps': json['feeDiscountBps'],
		'earnBoostBps': json['earnBoostBps'],
		'status': json['status'] ?? undefined,
		'unlocksAt': json['unlocksAt'] ?? undefined,
	};
}
export function GetCbxSubjectStakeResponseDataToJSON(value?: GetCbxSubjectStakeResponseData | null): any {
	if (value == null) return value;
	return {
		'balanceBaseUnits': value.balanceBaseUnits,
		'stakedBaseUnits': value.stakedBaseUnits,
		'availableBaseUnits': value.availableBaseUnits,
		'tierSlug': value.tierSlug,
		'feeDiscountBps': value.feeDiscountBps,
		'earnBoostBps': value.earnBoostBps,
		'status': value.status,
		'unlocksAt': value.unlocksAt,
	};
}
