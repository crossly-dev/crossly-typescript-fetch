import { GetLiveStreamPromoteResponseData, GetLiveStreamPromoteResponseDataFromJSON, GetLiveStreamPromoteResponseDataToJSON } from './GetLiveStreamPromoteResponseData.ts';
export interface GetLiveStreamPromoteResponse {
	data: GetLiveStreamPromoteResponseData;
}
export function GetLiveStreamPromoteResponseFromJSON(json: any): GetLiveStreamPromoteResponse {
	return GetLiveStreamPromoteResponseFromJSONTyped(json, false);
}
export function GetLiveStreamPromoteResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetLiveStreamPromoteResponse {
	if (json == null) return json;
	return {
		'data': GetLiveStreamPromoteResponseDataFromJSON(json['data']),
	};
}
export function GetLiveStreamPromoteResponseToJSON(value?: GetLiveStreamPromoteResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetLiveStreamPromoteResponseDataToJSON(value.data),
	};
}
