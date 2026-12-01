import { GetPublicTemplateResponseTemplate, GetPublicTemplateResponseTemplateFromJSON, GetPublicTemplateResponseTemplateToJSON } from './GetPublicTemplateResponseTemplate.ts';
export interface GetPublicTemplateResponse {
	template: GetPublicTemplateResponseTemplate;
}
export function GetPublicTemplateResponseFromJSON(json: any): GetPublicTemplateResponse {
	return GetPublicTemplateResponseFromJSONTyped(json, false);
}
export function GetPublicTemplateResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetPublicTemplateResponse {
	if (json == null) return json;
	return {
		'template': GetPublicTemplateResponseTemplateFromJSON(json['template']),
	};
}
export function GetPublicTemplateResponseToJSON(value?: GetPublicTemplateResponse | null): any {
	if (value == null) return value;
	return {
		'template': GetPublicTemplateResponseTemplateToJSON(value.template),
	};
}
