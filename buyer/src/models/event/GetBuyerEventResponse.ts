import { GetBuyerEventResponseData, GetBuyerEventResponseDataFromJSON, GetBuyerEventResponseDataToJSON } from './GetBuyerEventResponseData.ts';
export interface GetBuyerEventResponse {
	data: GetBuyerEventResponseData;
}
export function GetBuyerEventResponseFromJSON(json: any): GetBuyerEventResponse {
	return GetBuyerEventResponseFromJSONTyped(json, false);
}
export function GetBuyerEventResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerEventResponse {
	if (json == null) return json;
	return {
		'data': GetBuyerEventResponseDataFromJSON(json['data']),
	};
}
export function GetBuyerEventResponseToJSON(value?: GetBuyerEventResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetBuyerEventResponseDataToJSON(value.data),
	};
}
