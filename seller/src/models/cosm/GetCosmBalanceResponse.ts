import { GetCosmBalanceResponseData, GetCosmBalanceResponseDataFromJSON, GetCosmBalanceResponseDataToJSON } from './GetCosmBalanceResponseData.ts';
export interface GetCosmBalanceResponse {
	data: GetCosmBalanceResponseData;
}
export function GetCosmBalanceResponseFromJSON(json: any): GetCosmBalanceResponse {
	return GetCosmBalanceResponseFromJSONTyped(json, false);
}
export function GetCosmBalanceResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCosmBalanceResponse {
	if (json == null) return json;
	return {
		'data': GetCosmBalanceResponseDataFromJSON(json['data']),
	};
}
export function GetCosmBalanceResponseToJSON(value?: GetCosmBalanceResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetCosmBalanceResponseDataToJSON(value.data),
	};
}
