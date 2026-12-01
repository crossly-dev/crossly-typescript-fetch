import { GetWholesaleReserveResponseData, GetWholesaleReserveResponseDataFromJSON, GetWholesaleReserveResponseDataToJSON } from './GetWholesaleReserveResponseData.ts';
export interface GetWholesaleReserveResponse {
	data: GetWholesaleReserveResponseData;
}
export function GetWholesaleReserveResponseFromJSON(json: any): GetWholesaleReserveResponse {
	return GetWholesaleReserveResponseFromJSONTyped(json, false);
}
export function GetWholesaleReserveResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWholesaleReserveResponse {
	if (json == null) return json;
	return {
		'data': GetWholesaleReserveResponseDataFromJSON(json['data']),
	};
}
export function GetWholesaleReserveResponseToJSON(value?: GetWholesaleReserveResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetWholesaleReserveResponseDataToJSON(value.data),
	};
}
