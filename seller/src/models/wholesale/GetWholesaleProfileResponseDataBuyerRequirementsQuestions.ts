export interface GetWholesaleProfileResponseDataBuyerRequirementsQuestions {
	id: string;
	label: string;
	type: GetWholesaleProfileResponseDataBuyerRequirementsQuestionsTypeEnum;
	options?: Array<string> | null;
	required: boolean;
}
export enum GetWholesaleProfileResponseDataBuyerRequirementsQuestionsTypeEnum {
	Number = 'number',
	Select = 'select',
	Text = 'text'
}
export function GetWholesaleProfileResponseDataBuyerRequirementsQuestionsFromJSON(json: any): GetWholesaleProfileResponseDataBuyerRequirementsQuestions {
	return GetWholesaleProfileResponseDataBuyerRequirementsQuestionsFromJSONTyped(json, false);
}
export function GetWholesaleProfileResponseDataBuyerRequirementsQuestionsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWholesaleProfileResponseDataBuyerRequirementsQuestions {
	if (json == null) return json;
	return {
		'id': json['id'],
		'label': json['label'],
		'type': json['type'],
		'options': json['options'] ?? undefined,
		'required': json['required'],
	};
}
export function GetWholesaleProfileResponseDataBuyerRequirementsQuestionsToJSON(value?: GetWholesaleProfileResponseDataBuyerRequirementsQuestions | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'label': value.label,
		'type': value.type,
		'options': value.options,
		'required': value.required,
	};
}
