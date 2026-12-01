import { GetCosmEmployeeFeeQuoteResponseData, GetCosmEmployeeFeeQuoteResponseDataFromJSON, GetCosmEmployeeFeeQuoteResponseDataToJSON } from './GetCosmEmployeeFeeQuoteResponseData.ts';
export interface GetCosmEmployeeFeeQuoteResponse {
	data: GetCosmEmployeeFeeQuoteResponseData;
}
export function GetCosmEmployeeFeeQuoteResponseFromJSON(json: any): GetCosmEmployeeFeeQuoteResponse {
	return GetCosmEmployeeFeeQuoteResponseFromJSONTyped(json, false);
}
export function GetCosmEmployeeFeeQuoteResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCosmEmployeeFeeQuoteResponse {
	if (json == null) return json;
	return {
		'data': GetCosmEmployeeFeeQuoteResponseDataFromJSON(json['data']),
	};
}
export function GetCosmEmployeeFeeQuoteResponseToJSON(value?: GetCosmEmployeeFeeQuoteResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetCosmEmployeeFeeQuoteResponseDataToJSON(value.data),
	};
}
