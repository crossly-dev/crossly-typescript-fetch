export interface CreateCbxSubjectStakeResponseData {
	stakeId: string;
	tierSlug: string;
	baseUnits: string;
	feeDiscountBps: number;
	earnBoostBps: number;
}
export function CreateCbxSubjectStakeResponseDataFromJSON(json: any): CreateCbxSubjectStakeResponseData {
	return CreateCbxSubjectStakeResponseDataFromJSONTyped(json, false);
}
export function CreateCbxSubjectStakeResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxSubjectStakeResponseData {
	if (json == null) return json;
	return {
		'stakeId': json['stakeId'],
		'tierSlug': json['tierSlug'],
		'baseUnits': json['baseUnits'],
		'feeDiscountBps': json['feeDiscountBps'],
		'earnBoostBps': json['earnBoostBps'],
	};
}
export function CreateCbxSubjectStakeResponseDataToJSON(value?: CreateCbxSubjectStakeResponseData | null): any {
	if (value == null) return value;
	return {
		'stakeId': value.stakeId,
		'tierSlug': value.tierSlug,
		'baseUnits': value.baseUnits,
		'feeDiscountBps': value.feeDiscountBps,
		'earnBoostBps': value.earnBoostBps,
	};
}
