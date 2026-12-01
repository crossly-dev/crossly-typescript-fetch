import { GetTcgLadderMeResponseData, GetTcgLadderMeResponseDataFromJSON, GetTcgLadderMeResponseDataToJSON } from './GetTcgLadderMeResponseData.ts';
export interface GetTcgLadderMeResponse {
	data: GetTcgLadderMeResponseData;
}
export function GetTcgLadderMeResponseFromJSON(json: any): GetTcgLadderMeResponse {
	return GetTcgLadderMeResponseFromJSONTyped(json, false);
}
export function GetTcgLadderMeResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetTcgLadderMeResponse {
	if (json == null) return json;
	return {
		'data': GetTcgLadderMeResponseDataFromJSON(json['data']),
	};
}
export function GetTcgLadderMeResponseToJSON(value?: GetTcgLadderMeResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetTcgLadderMeResponseDataToJSON(value.data),
	};
}
