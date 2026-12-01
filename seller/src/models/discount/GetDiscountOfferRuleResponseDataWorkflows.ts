export interface GetDiscountOfferRuleResponseDataWorkflows {
	platform: GetDiscountOfferRuleResponseDataWorkflowsPlatformEnum;
	workflowId?: string | null;
	active: boolean;
}
export enum GetDiscountOfferRuleResponseDataWorkflowsPlatformEnum {
	Ebay = 'ebay',
	Poshmark = 'poshmark',
	Mercari = 'mercari',
	Depop = 'depop',
	Grailed = 'grailed',
	Vestiaire = 'vestiaire',
	Crossly = 'crossly'
}
export function GetDiscountOfferRuleResponseDataWorkflowsFromJSON(json: any): GetDiscountOfferRuleResponseDataWorkflows {
	return GetDiscountOfferRuleResponseDataWorkflowsFromJSONTyped(json, false);
}
export function GetDiscountOfferRuleResponseDataWorkflowsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetDiscountOfferRuleResponseDataWorkflows {
	if (json == null) return json;
	return {
		'platform': json['platform'],
		'workflowId': json['workflowId'] ?? undefined,
		'active': json['active'],
	};
}
export function GetDiscountOfferRuleResponseDataWorkflowsToJSON(value?: GetDiscountOfferRuleResponseDataWorkflows | null): any {
	if (value == null) return value;
	return {
		'platform': value.platform,
		'workflowId': value.workflowId,
		'active': value.active,
	};
}
