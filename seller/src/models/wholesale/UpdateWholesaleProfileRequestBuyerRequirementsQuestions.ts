export interface UpdateWholesaleProfileRequestBuyerRequirementsQuestions {
	id: string;
	label: string;
	type: UpdateWholesaleProfileRequestBuyerRequirementsQuestionsTypeEnum;
	options?: Array<string>;
	required?: boolean;
}
export enum UpdateWholesaleProfileRequestBuyerRequirementsQuestionsTypeEnum {
	Number = 'number',
	Select = 'select',
	Text = 'text'
}
export function UpdateWholesaleProfileRequestBuyerRequirementsQuestionsFromJSON(json: any): UpdateWholesaleProfileRequestBuyerRequirementsQuestions {
	return UpdateWholesaleProfileRequestBuyerRequirementsQuestionsFromJSONTyped(json, false);
}
export function UpdateWholesaleProfileRequestBuyerRequirementsQuestionsFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWholesaleProfileRequestBuyerRequirementsQuestions {
	if (json == null) return json;
	return {
		'id': json['id'],
		'label': json['label'],
		'type': json['type'],
		'options': json['options'] ?? undefined,
		'required': json['required'] ?? undefined,
	};
}
export function UpdateWholesaleProfileRequestBuyerRequirementsQuestionsToJSON(value?: UpdateWholesaleProfileRequestBuyerRequirementsQuestions | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'label': value.label,
		'type': value.type,
		'options': value.options,
		'required': value.required,
	};
}
