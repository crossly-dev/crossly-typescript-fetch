export interface GetWholesaleOverviewResponseDataProfileBuyerRequirements {
	requireResaleCert: boolean;
	certStates?: Array<string> | null;
	requireTaxId: boolean;
	questions: Array<{ [key: string]: any; }>;
}
export function GetWholesaleOverviewResponseDataProfileBuyerRequirementsFromJSON(json: any): GetWholesaleOverviewResponseDataProfileBuyerRequirements {
	return GetWholesaleOverviewResponseDataProfileBuyerRequirementsFromJSONTyped(json, false);
}
export function GetWholesaleOverviewResponseDataProfileBuyerRequirementsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWholesaleOverviewResponseDataProfileBuyerRequirements {
	if (json == null) return json;
	return {
		'requireResaleCert': json['requireResaleCert'],
		'certStates': json['certStates'] ?? undefined,
		'requireTaxId': json['requireTaxId'],
		'questions': json['questions'],
	};
}
export function GetWholesaleOverviewResponseDataProfileBuyerRequirementsToJSON(value?: GetWholesaleOverviewResponseDataProfileBuyerRequirements | null): any {
	if (value == null) return value;
	return {
		'requireResaleCert': value.requireResaleCert,
		'certStates': value.certStates,
		'requireTaxId': value.requireTaxId,
		'questions': value.questions,
	};
}
