import { GetBreakResponseData, GetBreakResponseDataFromJSON, GetBreakResponseDataToJSON } from './GetBreakResponseData.ts';
export interface GetBreakResponse {
	data: GetBreakResponseData;
}
export function GetBreakResponseFromJSON(json: any): GetBreakResponse {
	return GetBreakResponseFromJSONTyped(json, false);
}
export function GetBreakResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBreakResponse {
	if (json == null) return json;
	return {
		'data': GetBreakResponseDataFromJSON(json['data']),
	};
}
export function GetBreakResponseToJSON(value?: GetBreakResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetBreakResponseDataToJSON(value.data),
	};
}
