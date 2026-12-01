import { GetVaultMarketPredictionMarketTradeResponseItems, GetVaultMarketPredictionMarketTradeResponseItemsFromJSON, GetVaultMarketPredictionMarketTradeResponseItemsToJSON } from './GetVaultMarketPredictionMarketTradeResponseItems.ts';
export interface GetVaultMarketPredictionMarketTradeResponse {
	items: Array<GetVaultMarketPredictionMarketTradeResponseItems>;
	nextBefore?: number | null;
}
export function GetVaultMarketPredictionMarketTradeResponseFromJSON(json: any): GetVaultMarketPredictionMarketTradeResponse {
	return GetVaultMarketPredictionMarketTradeResponseFromJSONTyped(json, false);
}
export function GetVaultMarketPredictionMarketTradeResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketPredictionMarketTradeResponse {
	if (json == null) return json;
	return {
		'items': ((json['items'] as Array<any>).map(GetVaultMarketPredictionMarketTradeResponseItemsFromJSON)),
		'nextBefore': json['nextBefore'] ?? undefined,
	};
}
export function GetVaultMarketPredictionMarketTradeResponseToJSON(value?: GetVaultMarketPredictionMarketTradeResponse | null): any {
	if (value == null) return value;
	return {
		'items': ((value.items as Array<any>).map(GetVaultMarketPredictionMarketTradeResponseItemsToJSON)),
		'nextBefore': value.nextBefore,
	};
}
