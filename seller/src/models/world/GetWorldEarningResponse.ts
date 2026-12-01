import { GetWorldEarningResponseData, GetWorldEarningResponseDataFromJSON, GetWorldEarningResponseDataToJSON } from './GetWorldEarningResponseData.ts';
export interface GetWorldEarningResponse {
	data: GetWorldEarningResponseData;
}
export function GetWorldEarningResponseFromJSON(json: any): GetWorldEarningResponse {
	return GetWorldEarningResponseFromJSONTyped(json, false);
}
export function GetWorldEarningResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldEarningResponse {
	if (json == null) return json;
	return {
		'data': GetWorldEarningResponseDataFromJSON(json['data']),
	};
}
export function GetWorldEarningResponseToJSON(value?: GetWorldEarningResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetWorldEarningResponseDataToJSON(value.data),
	};
}
