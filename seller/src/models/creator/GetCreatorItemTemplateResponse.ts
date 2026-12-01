import { GetCreatorItemTemplateResponseData, GetCreatorItemTemplateResponseDataFromJSON, GetCreatorItemTemplateResponseDataToJSON } from './GetCreatorItemTemplateResponseData.ts';
export interface GetCreatorItemTemplateResponse {
	data: GetCreatorItemTemplateResponseData;
}
export function GetCreatorItemTemplateResponseFromJSON(json: any): GetCreatorItemTemplateResponse {
	return GetCreatorItemTemplateResponseFromJSONTyped(json, false);
}
export function GetCreatorItemTemplateResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCreatorItemTemplateResponse {
	if (json == null) return json;
	return {
		'data': GetCreatorItemTemplateResponseDataFromJSON(json['data']),
	};
}
export function GetCreatorItemTemplateResponseToJSON(value?: GetCreatorItemTemplateResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetCreatorItemTemplateResponseDataToJSON(value.data),
	};
}
