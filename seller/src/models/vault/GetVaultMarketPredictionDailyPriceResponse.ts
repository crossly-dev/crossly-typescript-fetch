import { GetVaultMarketPredictionDailyPriceResponsePrices, GetVaultMarketPredictionDailyPriceResponsePricesFromJSON, GetVaultMarketPredictionDailyPriceResponsePricesToJSON } from './GetVaultMarketPredictionDailyPriceResponsePrices.ts';
export interface GetVaultMarketPredictionDailyPriceResponse {
	day: string;
	prices: Array<GetVaultMarketPredictionDailyPriceResponsePrices>;
}
export function GetVaultMarketPredictionDailyPriceResponseFromJSON(json: any): GetVaultMarketPredictionDailyPriceResponse {
	return GetVaultMarketPredictionDailyPriceResponseFromJSONTyped(json, false);
}
export function GetVaultMarketPredictionDailyPriceResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketPredictionDailyPriceResponse {
	if (json == null) return json;
	return {
		'day': json['day'],
		'prices': ((json['prices'] as Array<any>).map(GetVaultMarketPredictionDailyPriceResponsePricesFromJSON)),
	};
}
export function GetVaultMarketPredictionDailyPriceResponseToJSON(value?: GetVaultMarketPredictionDailyPriceResponse | null): any {
	if (value == null) return value;
	return {
		'day': value.day,
		'prices': ((value.prices as Array<any>).map(GetVaultMarketPredictionDailyPriceResponsePricesToJSON)),
	};
}
