import { GetBuyerRentalResponseData, GetBuyerRentalResponseDataFromJSON, GetBuyerRentalResponseDataToJSON } from './GetBuyerRentalResponseData.ts';
export interface GetBuyerRentalResponse {
	data: GetBuyerRentalResponseData;
}
export function GetBuyerRentalResponseFromJSON(json: any): GetBuyerRentalResponse {
	return GetBuyerRentalResponseFromJSONTyped(json, false);
}
export function GetBuyerRentalResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerRentalResponse {
	if (json == null) return json;
	return {
		'data': GetBuyerRentalResponseDataFromJSON(json['data']),
	};
}
export function GetBuyerRentalResponseToJSON(value?: GetBuyerRentalResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetBuyerRentalResponseDataToJSON(value.data),
	};
}
