import { GetWorldManageVisitorResponseData, GetWorldManageVisitorResponseDataFromJSON, GetWorldManageVisitorResponseDataToJSON } from './GetWorldManageVisitorResponseData.ts';
export interface GetWorldManageVisitorResponse {
	data: GetWorldManageVisitorResponseData;
}
export function GetWorldManageVisitorResponseFromJSON(json: any): GetWorldManageVisitorResponse {
	return GetWorldManageVisitorResponseFromJSONTyped(json, false);
}
export function GetWorldManageVisitorResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldManageVisitorResponse {
	if (json == null) return json;
	return {
		'data': GetWorldManageVisitorResponseDataFromJSON(json['data']),
	};
}
export function GetWorldManageVisitorResponseToJSON(value?: GetWorldManageVisitorResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetWorldManageVisitorResponseDataToJSON(value.data),
	};
}
