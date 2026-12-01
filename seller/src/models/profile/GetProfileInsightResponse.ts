import { GetProfileInsightResponseData, GetProfileInsightResponseDataFromJSON, GetProfileInsightResponseDataToJSON } from './GetProfileInsightResponseData.ts';
export interface GetProfileInsightResponse {
	data: GetProfileInsightResponseData;
}
export function GetProfileInsightResponseFromJSON(json: any): GetProfileInsightResponse {
	return GetProfileInsightResponseFromJSONTyped(json, false);
}
export function GetProfileInsightResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetProfileInsightResponse {
	if (json == null) return json;
	return {
		'data': GetProfileInsightResponseDataFromJSON(json['data']),
	};
}
export function GetProfileInsightResponseToJSON(value?: GetProfileInsightResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetProfileInsightResponseDataToJSON(value.data),
	};
}
