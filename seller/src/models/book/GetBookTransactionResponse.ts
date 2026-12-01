import { GetBookTransactionResponseData, GetBookTransactionResponseDataFromJSON, GetBookTransactionResponseDataToJSON } from './GetBookTransactionResponseData.ts';
export interface GetBookTransactionResponse {
	data: GetBookTransactionResponseData;
}
export function GetBookTransactionResponseFromJSON(json: any): GetBookTransactionResponse {
	return GetBookTransactionResponseFromJSONTyped(json, false);
}
export function GetBookTransactionResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBookTransactionResponse {
	if (json == null) return json;
	return {
		'data': GetBookTransactionResponseDataFromJSON(json['data']),
	};
}
export function GetBookTransactionResponseToJSON(value?: GetBookTransactionResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetBookTransactionResponseDataToJSON(value.data),
	};
}
