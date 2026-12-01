import { GetTcgLadderResponseData, GetTcgLadderResponseDataFromJSON, GetTcgLadderResponseDataToJSON } from './GetTcgLadderResponseData.ts';
export interface GetTcgLadderResponse {
	data: GetTcgLadderResponseData;
}
export function GetTcgLadderResponseFromJSON(json: any): GetTcgLadderResponse {
	return GetTcgLadderResponseFromJSONTyped(json, false);
}
export function GetTcgLadderResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetTcgLadderResponse {
	if (json == null) return json;
	return {
		'data': GetTcgLadderResponseDataFromJSON(json['data']),
	};
}
export function GetTcgLadderResponseToJSON(value?: GetTcgLadderResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetTcgLadderResponseDataToJSON(value.data),
	};
}
