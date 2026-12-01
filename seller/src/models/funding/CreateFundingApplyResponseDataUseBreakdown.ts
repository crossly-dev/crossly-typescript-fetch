export interface CreateFundingApplyResponseDataUseBreakdown {
	use: string;
	cents: number;
}
export function CreateFundingApplyResponseDataUseBreakdownFromJSON(json: any): CreateFundingApplyResponseDataUseBreakdown {
	return CreateFundingApplyResponseDataUseBreakdownFromJSONTyped(json, false);
}
export function CreateFundingApplyResponseDataUseBreakdownFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateFundingApplyResponseDataUseBreakdown {
	if (json == null) return json;
	return {
		'use': json['use'],
		'cents': json['cents'],
	};
}
export function CreateFundingApplyResponseDataUseBreakdownToJSON(value?: CreateFundingApplyResponseDataUseBreakdown | null): any {
	if (value == null) return value;
	return {
		'use': value.use,
		'cents': value.cents,
	};
}
