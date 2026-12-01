export interface CreateAnalyticExperimentRequestApplyPrice {
	newPriceCents: number;
}
export function CreateAnalyticExperimentRequestApplyPriceFromJSON(json: any): CreateAnalyticExperimentRequestApplyPrice {
	return CreateAnalyticExperimentRequestApplyPriceFromJSONTyped(json, false);
}
export function CreateAnalyticExperimentRequestApplyPriceFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateAnalyticExperimentRequestApplyPrice {
	if (json == null) return json;
	return {
		'newPriceCents': json['newPriceCents'],
	};
}
export function CreateAnalyticExperimentRequestApplyPriceToJSON(value?: CreateAnalyticExperimentRequestApplyPrice | null): any {
	if (value == null) return value;
	return {
		'newPriceCents': value.newPriceCents,
	};
}
