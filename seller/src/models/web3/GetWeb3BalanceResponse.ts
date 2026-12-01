import { GetWeb3BalanceResponseData, GetWeb3BalanceResponseDataFromJSON, GetWeb3BalanceResponseDataToJSON } from './GetWeb3BalanceResponseData.ts';
export interface GetWeb3BalanceResponse {
	data: GetWeb3BalanceResponseData;
}
export function GetWeb3BalanceResponseFromJSON(json: any): GetWeb3BalanceResponse {
	return GetWeb3BalanceResponseFromJSONTyped(json, false);
}
export function GetWeb3BalanceResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWeb3BalanceResponse {
	if (json == null) return json;
	return {
		'data': GetWeb3BalanceResponseDataFromJSON(json['data']),
	};
}
export function GetWeb3BalanceResponseToJSON(value?: GetWeb3BalanceResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetWeb3BalanceResponseDataToJSON(value.data),
	};
}
