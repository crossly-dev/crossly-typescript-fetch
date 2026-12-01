import { GetCreatorTemplateResponseData, GetCreatorTemplateResponseDataFromJSON, GetCreatorTemplateResponseDataToJSON } from './GetCreatorTemplateResponseData.ts';
export interface GetCreatorTemplateResponse {
	data: GetCreatorTemplateResponseData;
}
export function GetCreatorTemplateResponseFromJSON(json: any): GetCreatorTemplateResponse {
	return GetCreatorTemplateResponseFromJSONTyped(json, false);
}
export function GetCreatorTemplateResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCreatorTemplateResponse {
	if (json == null) return json;
	return {
		'data': GetCreatorTemplateResponseDataFromJSON(json['data']),
	};
}
export function GetCreatorTemplateResponseToJSON(value?: GetCreatorTemplateResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetCreatorTemplateResponseDataToJSON(value.data),
	};
}
