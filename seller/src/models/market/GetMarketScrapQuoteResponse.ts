import { GetMarketScrapQuoteResponseData, GetMarketScrapQuoteResponseDataFromJSON, GetMarketScrapQuoteResponseDataToJSON } from './GetMarketScrapQuoteResponseData.ts';
export interface GetMarketScrapQuoteResponse {
	data: GetMarketScrapQuoteResponseData;
}
export function GetMarketScrapQuoteResponseFromJSON(json: any): GetMarketScrapQuoteResponse {
	return GetMarketScrapQuoteResponseFromJSONTyped(json, false);
}
export function GetMarketScrapQuoteResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetMarketScrapQuoteResponse {
	if (json == null) return json;
	return {
		'data': GetMarketScrapQuoteResponseDataFromJSON(json['data']),
	};
}
export function GetMarketScrapQuoteResponseToJSON(value?: GetMarketScrapQuoteResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetMarketScrapQuoteResponseDataToJSON(value.data),
	};
}
