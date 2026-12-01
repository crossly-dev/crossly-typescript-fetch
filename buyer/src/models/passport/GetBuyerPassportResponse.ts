import { GetBuyerPassportResponseData, GetBuyerPassportResponseDataFromJSON, GetBuyerPassportResponseDataToJSON } from './GetBuyerPassportResponseData.ts';
export interface GetBuyerPassportResponse {
	data: GetBuyerPassportResponseData;
}
export function GetBuyerPassportResponseFromJSON(json: any): GetBuyerPassportResponse {
	return GetBuyerPassportResponseFromJSONTyped(json, false);
}
export function GetBuyerPassportResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerPassportResponse {
	if (json == null) return json;
	return {
		'data': GetBuyerPassportResponseDataFromJSON(json['data']),
	};
}
export function GetBuyerPassportResponseToJSON(value?: GetBuyerPassportResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetBuyerPassportResponseDataToJSON(value.data),
	};
}
