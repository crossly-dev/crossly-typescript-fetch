import { exists } from '../../runtime.ts';
import { UpdateWholesaleProfileRequestBuyerRequirementsQuestions, UpdateWholesaleProfileRequestBuyerRequirementsQuestionsFromJSON, UpdateWholesaleProfileRequestBuyerRequirementsQuestionsToJSON } from './UpdateWholesaleProfileRequestBuyerRequirementsQuestions.ts';
export interface UpdateWholesaleProfileRequestBuyerRequirements {
	requireResaleCert?: boolean;
	certStates?: Array<string>;
	requireTaxId?: boolean;
	questions?: Array<UpdateWholesaleProfileRequestBuyerRequirementsQuestions>;
}
export function UpdateWholesaleProfileRequestBuyerRequirementsFromJSON(json: any): UpdateWholesaleProfileRequestBuyerRequirements {
	return UpdateWholesaleProfileRequestBuyerRequirementsFromJSONTyped(json, false);
}
export function UpdateWholesaleProfileRequestBuyerRequirementsFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWholesaleProfileRequestBuyerRequirements {
	if (json == null) return json;
	return {
		'requireResaleCert': json['requireResaleCert'] ?? undefined,
		'certStates': json['certStates'] ?? undefined,
		'requireTaxId': json['requireTaxId'] ?? undefined,
		'questions': !exists(json, 'questions') ? undefined : ((json['questions'] as Array<any>).map(UpdateWholesaleProfileRequestBuyerRequirementsQuestionsFromJSON)),
	};
}
export function UpdateWholesaleProfileRequestBuyerRequirementsToJSON(value?: UpdateWholesaleProfileRequestBuyerRequirements | null): any {
	if (value == null) return value;
	return {
		'requireResaleCert': value.requireResaleCert,
		'certStates': value.certStates,
		'requireTaxId': value.requireTaxId,
		'questions': value.questions === undefined ? undefined : ((value.questions as Array<any>).map(UpdateWholesaleProfileRequestBuyerRequirementsQuestionsToJSON)),
	};
}
