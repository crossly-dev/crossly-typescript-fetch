import { GetBuyerCreationResponseData, GetBuyerCreationResponseDataFromJSON, GetBuyerCreationResponseDataToJSON } from './GetBuyerCreationResponseData.ts';
export interface GetBuyerCreationResponse {
	data: GetBuyerCreationResponseData;
}
export function GetBuyerCreationResponseFromJSON(json: any): GetBuyerCreationResponse {
	return GetBuyerCreationResponseFromJSONTyped(json, false);
}
export function GetBuyerCreationResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerCreationResponse {
	if (json == null) return json;
	return {
		'data': GetBuyerCreationResponseDataFromJSON(json['data']),
	};
}
export function GetBuyerCreationResponseToJSON(value?: GetBuyerCreationResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetBuyerCreationResponseDataToJSON(value.data),
	};
}
