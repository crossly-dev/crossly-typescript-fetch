import { GetLiveStreamRecapResponseData, GetLiveStreamRecapResponseDataFromJSON, GetLiveStreamRecapResponseDataToJSON } from './GetLiveStreamRecapResponseData.ts';
export interface GetLiveStreamRecapResponse {
	data: GetLiveStreamRecapResponseData;
}
export function GetLiveStreamRecapResponseFromJSON(json: any): GetLiveStreamRecapResponse {
	return GetLiveStreamRecapResponseFromJSONTyped(json, false);
}
export function GetLiveStreamRecapResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetLiveStreamRecapResponse {
	if (json == null) return json;
	return {
		'data': GetLiveStreamRecapResponseDataFromJSON(json['data']),
	};
}
export function GetLiveStreamRecapResponseToJSON(value?: GetLiveStreamRecapResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetLiveStreamRecapResponseDataToJSON(value.data),
	};
}
