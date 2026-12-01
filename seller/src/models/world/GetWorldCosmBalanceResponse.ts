import { GetWorldCosmBalanceResponseData, GetWorldCosmBalanceResponseDataFromJSON, GetWorldCosmBalanceResponseDataToJSON } from './GetWorldCosmBalanceResponseData.ts';
export interface GetWorldCosmBalanceResponse {
	data: GetWorldCosmBalanceResponseData;
}
export function GetWorldCosmBalanceResponseFromJSON(json: any): GetWorldCosmBalanceResponse {
	return GetWorldCosmBalanceResponseFromJSONTyped(json, false);
}
export function GetWorldCosmBalanceResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldCosmBalanceResponse {
	if (json == null) return json;
	return {
		'data': GetWorldCosmBalanceResponseDataFromJSON(json['data']),
	};
}
export function GetWorldCosmBalanceResponseToJSON(value?: GetWorldCosmBalanceResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetWorldCosmBalanceResponseDataToJSON(value.data),
	};
}
