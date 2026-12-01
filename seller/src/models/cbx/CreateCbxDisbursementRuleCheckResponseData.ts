export interface CreateCbxDisbursementRuleCheckResponseData {
	outcome: CreateCbxDisbursementRuleCheckResponseDataOutcomeEnum;
	fired: boolean;
	poolBaseUnits: string;
	thresholdBaseUnits: string;
	distributeBaseUnits: string;
	coverageBps?: number | null;
	campaignId?: string | null;
}
export enum CreateCbxDisbursementRuleCheckResponseDataOutcomeEnum {
	Coverage = 'coverage',
	Cadence = 'cadence',
	NoPrice = 'no_price',
	Inactive = 'inactive',
	Fired = 'fired',
	BelowThreshold = 'below_threshold',
	NoRecipients = 'no_recipients'
}
export function CreateCbxDisbursementRuleCheckResponseDataFromJSON(json: any): CreateCbxDisbursementRuleCheckResponseData {
	return CreateCbxDisbursementRuleCheckResponseDataFromJSONTyped(json, false);
}
export function CreateCbxDisbursementRuleCheckResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxDisbursementRuleCheckResponseData {
	if (json == null) return json;
	return {
		'outcome': json['outcome'],
		'fired': json['fired'],
		'poolBaseUnits': json['poolBaseUnits'],
		'thresholdBaseUnits': json['thresholdBaseUnits'],
		'distributeBaseUnits': json['distributeBaseUnits'],
		'coverageBps': json['coverageBps'] ?? undefined,
		'campaignId': json['campaignId'] ?? undefined,
	};
}
export function CreateCbxDisbursementRuleCheckResponseDataToJSON(value?: CreateCbxDisbursementRuleCheckResponseData | null): any {
	if (value == null) return value;
	return {
		'outcome': value.outcome,
		'fired': value.fired,
		'poolBaseUnits': value.poolBaseUnits,
		'thresholdBaseUnits': value.thresholdBaseUnits,
		'distributeBaseUnits': value.distributeBaseUnits,
		'coverageBps': value.coverageBps,
		'campaignId': value.campaignId,
	};
}
