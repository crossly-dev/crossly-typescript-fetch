import { GetBuyerCreatorResponseData, GetBuyerCreatorResponseDataFromJSON, GetBuyerCreatorResponseDataToJSON } from './GetBuyerCreatorResponseData.ts';
export interface GetBuyerCreatorResponse {
	data: GetBuyerCreatorResponseData;
}
export function GetBuyerCreatorResponseFromJSON(json: any): GetBuyerCreatorResponse {
	return GetBuyerCreatorResponseFromJSONTyped(json, false);
}
export function GetBuyerCreatorResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerCreatorResponse {
	if (json == null) return json;
	return {
		'data': GetBuyerCreatorResponseDataFromJSON(json['data']),
	};
}
export function GetBuyerCreatorResponseToJSON(value?: GetBuyerCreatorResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetBuyerCreatorResponseDataToJSON(value.data),
	};
}
