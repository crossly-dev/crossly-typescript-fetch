import { GetWorldGameTemplateResponseData, GetWorldGameTemplateResponseDataFromJSON, GetWorldGameTemplateResponseDataToJSON } from './GetWorldGameTemplateResponseData.ts';
export interface GetWorldGameTemplateResponse {
	data: GetWorldGameTemplateResponseData;
}
export function GetWorldGameTemplateResponseFromJSON(json: any): GetWorldGameTemplateResponse {
	return GetWorldGameTemplateResponseFromJSONTyped(json, false);
}
export function GetWorldGameTemplateResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldGameTemplateResponse {
	if (json == null) return json;
	return {
		'data': GetWorldGameTemplateResponseDataFromJSON(json['data']),
	};
}
export function GetWorldGameTemplateResponseToJSON(value?: GetWorldGameTemplateResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetWorldGameTemplateResponseDataToJSON(value.data),
	};
}
