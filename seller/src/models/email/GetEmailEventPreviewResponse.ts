import { GetEmailEventPreviewResponseData, GetEmailEventPreviewResponseDataFromJSON, GetEmailEventPreviewResponseDataToJSON } from './GetEmailEventPreviewResponseData.ts';
export interface GetEmailEventPreviewResponse {
	data: GetEmailEventPreviewResponseData;
}
export function GetEmailEventPreviewResponseFromJSON(json: any): GetEmailEventPreviewResponse {
	return GetEmailEventPreviewResponseFromJSONTyped(json, false);
}
export function GetEmailEventPreviewResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetEmailEventPreviewResponse {
	if (json == null) return json;
	return {
		'data': GetEmailEventPreviewResponseDataFromJSON(json['data']),
	};
}
export function GetEmailEventPreviewResponseToJSON(value?: GetEmailEventPreviewResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetEmailEventPreviewResponseDataToJSON(value.data),
	};
}
