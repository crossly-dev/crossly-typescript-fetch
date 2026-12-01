import { GetWalletCrosslyResponseData, GetWalletCrosslyResponseDataFromJSON, GetWalletCrosslyResponseDataToJSON } from './GetWalletCrosslyResponseData.ts';
export interface GetWalletCrosslyResponse {
	data: GetWalletCrosslyResponseData;
}
export function GetWalletCrosslyResponseFromJSON(json: any): GetWalletCrosslyResponse {
	return GetWalletCrosslyResponseFromJSONTyped(json, false);
}
export function GetWalletCrosslyResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWalletCrosslyResponse {
	if (json == null) return json;
	return {
		'data': GetWalletCrosslyResponseDataFromJSON(json['data']),
	};
}
export function GetWalletCrosslyResponseToJSON(value?: GetWalletCrosslyResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetWalletCrosslyResponseDataToJSON(value.data),
	};
}
