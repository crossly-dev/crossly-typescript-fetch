import { GetBuyerHomePlaceableResponseData, GetBuyerHomePlaceableResponseDataFromJSON, GetBuyerHomePlaceableResponseDataToJSON } from './GetBuyerHomePlaceableResponseData.ts';
export interface GetBuyerHomePlaceableResponse {
	data: GetBuyerHomePlaceableResponseData;
}
export function GetBuyerHomePlaceableResponseFromJSON(json: any): GetBuyerHomePlaceableResponse {
	return GetBuyerHomePlaceableResponseFromJSONTyped(json, false);
}
export function GetBuyerHomePlaceableResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerHomePlaceableResponse {
	if (json == null) return json;
	return {
		'data': GetBuyerHomePlaceableResponseDataFromJSON(json['data']),
	};
}
export function GetBuyerHomePlaceableResponseToJSON(value?: GetBuyerHomePlaceableResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetBuyerHomePlaceableResponseDataToJSON(value.data),
	};
}
