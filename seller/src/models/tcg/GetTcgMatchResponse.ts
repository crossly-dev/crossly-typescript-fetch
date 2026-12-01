import { GetTcgMatchResponseData, GetTcgMatchResponseDataFromJSON, GetTcgMatchResponseDataToJSON } from './GetTcgMatchResponseData.ts';
export interface GetTcgMatchResponse {
	data: GetTcgMatchResponseData;
}
export function GetTcgMatchResponseFromJSON(json: any): GetTcgMatchResponse {
	return GetTcgMatchResponseFromJSONTyped(json, false);
}
export function GetTcgMatchResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetTcgMatchResponse {
	if (json == null) return json;
	return {
		'data': GetTcgMatchResponseDataFromJSON(json['data']),
	};
}
export function GetTcgMatchResponseToJSON(value?: GetTcgMatchResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetTcgMatchResponseDataToJSON(value.data),
	};
}
