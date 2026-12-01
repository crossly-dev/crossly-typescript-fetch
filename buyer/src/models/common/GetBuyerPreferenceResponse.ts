import { GetBuyerPreferenceResponseData, GetBuyerPreferenceResponseDataFromJSON, GetBuyerPreferenceResponseDataToJSON } from './GetBuyerPreferenceResponseData.ts';
export interface GetBuyerPreferenceResponse {
	data: GetBuyerPreferenceResponseData;
}
export function GetBuyerPreferenceResponseFromJSON(json: any): GetBuyerPreferenceResponse {
	return GetBuyerPreferenceResponseFromJSONTyped(json, false);
}
export function GetBuyerPreferenceResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerPreferenceResponse {
	if (json == null) return json;
	return {
		'data': GetBuyerPreferenceResponseDataFromJSON(json['data']),
	};
}
export function GetBuyerPreferenceResponseToJSON(value?: GetBuyerPreferenceResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetBuyerPreferenceResponseDataToJSON(value.data),
	};
}
