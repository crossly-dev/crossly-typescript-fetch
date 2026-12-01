import { GetConnectionEmailResponseData, GetConnectionEmailResponseDataFromJSON, GetConnectionEmailResponseDataToJSON } from './GetConnectionEmailResponseData.ts';
export interface GetConnectionEmailResponse {
	data: GetConnectionEmailResponseData;
}
export function GetConnectionEmailResponseFromJSON(json: any): GetConnectionEmailResponse {
	return GetConnectionEmailResponseFromJSONTyped(json, false);
}
export function GetConnectionEmailResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetConnectionEmailResponse {
	if (json == null) return json;
	return {
		'data': GetConnectionEmailResponseDataFromJSON(json['data']),
	};
}
export function GetConnectionEmailResponseToJSON(value?: GetConnectionEmailResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetConnectionEmailResponseDataToJSON(value.data),
	};
}
