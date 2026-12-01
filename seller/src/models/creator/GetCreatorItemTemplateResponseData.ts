import { GetCreatorItemTemplateResponseDataBudget, GetCreatorItemTemplateResponseDataBudgetFromJSON, GetCreatorItemTemplateResponseDataBudgetToJSON } from './GetCreatorItemTemplateResponseDataBudget.ts';
import { GetCreatorItemTemplateResponseDataTemplates, GetCreatorItemTemplateResponseDataTemplatesFromJSON, GetCreatorItemTemplateResponseDataTemplatesToJSON } from './GetCreatorItemTemplateResponseDataTemplates.ts';
export interface GetCreatorItemTemplateResponseData {
	templates: Array<GetCreatorItemTemplateResponseDataTemplates>;
	budget: GetCreatorItemTemplateResponseDataBudget;
}
export function GetCreatorItemTemplateResponseDataFromJSON(json: any): GetCreatorItemTemplateResponseData {
	return GetCreatorItemTemplateResponseDataFromJSONTyped(json, false);
}
export function GetCreatorItemTemplateResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCreatorItemTemplateResponseData {
	if (json == null) return json;
	return {
		'templates': ((json['templates'] as Array<any>).map(GetCreatorItemTemplateResponseDataTemplatesFromJSON)),
		'budget': GetCreatorItemTemplateResponseDataBudgetFromJSON(json['budget']),
	};
}
export function GetCreatorItemTemplateResponseDataToJSON(value?: GetCreatorItemTemplateResponseData | null): any {
	if (value == null) return value;
	return {
		'templates': ((value.templates as Array<any>).map(GetCreatorItemTemplateResponseDataTemplatesToJSON)),
		'budget': GetCreatorItemTemplateResponseDataBudgetToJSON(value.budget),
	};
}
