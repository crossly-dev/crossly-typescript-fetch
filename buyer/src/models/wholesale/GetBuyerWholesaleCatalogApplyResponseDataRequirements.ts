import { GetBuyerWholesaleCatalogApplyResponseDataRequirementsQuestions, GetBuyerWholesaleCatalogApplyResponseDataRequirementsQuestionsFromJSON, GetBuyerWholesaleCatalogApplyResponseDataRequirementsQuestionsToJSON } from './GetBuyerWholesaleCatalogApplyResponseDataRequirementsQuestions.ts';
export interface GetBuyerWholesaleCatalogApplyResponseDataRequirements {
	requireResaleCert: boolean;
	certStates?: Array<string> | null;
	requireTaxId: boolean;
	questions: Array<GetBuyerWholesaleCatalogApplyResponseDataRequirementsQuestions>;
}
export function GetBuyerWholesaleCatalogApplyResponseDataRequirementsFromJSON(json: any): GetBuyerWholesaleCatalogApplyResponseDataRequirements {
	return GetBuyerWholesaleCatalogApplyResponseDataRequirementsFromJSONTyped(json, false);
}
export function GetBuyerWholesaleCatalogApplyResponseDataRequirementsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerWholesaleCatalogApplyResponseDataRequirements {
	if (json == null) return json;
	return {
		'requireResaleCert': json['requireResaleCert'],
		'certStates': json['certStates'] ?? undefined,
		'requireTaxId': json['requireTaxId'],
		'questions': ((json['questions'] as Array<any>).map(GetBuyerWholesaleCatalogApplyResponseDataRequirementsQuestionsFromJSON)),
	};
}
export function GetBuyerWholesaleCatalogApplyResponseDataRequirementsToJSON(value?: GetBuyerWholesaleCatalogApplyResponseDataRequirements | null): any {
	if (value == null) return value;
	return {
		'requireResaleCert': value.requireResaleCert,
		'certStates': value.certStates,
		'requireTaxId': value.requireTaxId,
		'questions': ((value.questions as Array<any>).map(GetBuyerWholesaleCatalogApplyResponseDataRequirementsQuestionsToJSON)),
	};
}
