import { PassportResponseData, PassportResponseDataFromJSON, PassportResponseDataToJSON } from './PassportResponseData.ts';
export interface PassportResponse {
	data: PassportResponseData;
}
export function PassportResponseFromJSON(json: any): PassportResponse {
	return PassportResponseFromJSONTyped(json, false);
}
export function PassportResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): PassportResponse {
	if (json == null) return json;
	return {
		'data': PassportResponseDataFromJSON(json['data']),
	};
}
export function PassportResponseToJSON(value?: PassportResponse | null): any {
	if (value == null) return value;
	return {
		'data': PassportResponseDataToJSON(value.data),
	};
}
