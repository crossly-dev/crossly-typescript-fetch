import { GetWholesaleProfileResponseDataBuyerRequirementsQuestions, GetWholesaleProfileResponseDataBuyerRequirementsQuestionsFromJSON, GetWholesaleProfileResponseDataBuyerRequirementsQuestionsToJSON } from './GetWholesaleProfileResponseDataBuyerRequirementsQuestions.ts';
export interface GetWholesaleProfileResponseDataBuyerRequirements {
	requireResaleCert: boolean;
	certStates?: Array<string> | null;
	requireTaxId: boolean;
	questions: Array<GetWholesaleProfileResponseDataBuyerRequirementsQuestions>;
}
export function GetWholesaleProfileResponseDataBuyerRequirementsFromJSON(json: any): GetWholesaleProfileResponseDataBuyerRequirements {
	return GetWholesaleProfileResponseDataBuyerRequirementsFromJSONTyped(json, false);
}
export function GetWholesaleProfileResponseDataBuyerRequirementsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWholesaleProfileResponseDataBuyerRequirements {
	if (json == null) return json;
	return {
		'requireResaleCert': json['requireResaleCert'],
		'certStates': json['certStates'] ?? undefined,
		'requireTaxId': json['requireTaxId'],
		'questions': ((json['questions'] as Array<any>).map(GetWholesaleProfileResponseDataBuyerRequirementsQuestionsFromJSON)),
	};
}
export function GetWholesaleProfileResponseDataBuyerRequirementsToJSON(value?: GetWholesaleProfileResponseDataBuyerRequirements | null): any {
	if (value == null) return value;
	return {
		'requireResaleCert': value.requireResaleCert,
		'certStates': value.certStates,
		'requireTaxId': value.requireTaxId,
		'questions': ((value.questions as Array<any>).map(GetWholesaleProfileResponseDataBuyerRequirementsQuestionsToJSON)),
	};
}
