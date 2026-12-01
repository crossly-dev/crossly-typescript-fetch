import { GetBuyerBadgeResponseData, GetBuyerBadgeResponseDataFromJSON, GetBuyerBadgeResponseDataToJSON } from './GetBuyerBadgeResponseData.ts';
export interface GetBuyerBadgeResponse {
	data: GetBuyerBadgeResponseData;
}
export function GetBuyerBadgeResponseFromJSON(json: any): GetBuyerBadgeResponse {
	return GetBuyerBadgeResponseFromJSONTyped(json, false);
}
export function GetBuyerBadgeResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerBadgeResponse {
	if (json == null) return json;
	return {
		'data': GetBuyerBadgeResponseDataFromJSON(json['data']),
	};
}
export function GetBuyerBadgeResponseToJSON(value?: GetBuyerBadgeResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetBuyerBadgeResponseDataToJSON(value.data),
	};
}
