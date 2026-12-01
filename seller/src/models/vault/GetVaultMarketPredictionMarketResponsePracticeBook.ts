import { GetVaultMarketPredictionMarketResponseBookBids, GetVaultMarketPredictionMarketResponseBookBidsFromJSON, GetVaultMarketPredictionMarketResponseBookBidsToJSON } from './GetVaultMarketPredictionMarketResponseBookBids.ts';
export interface GetVaultMarketPredictionMarketResponsePracticeBook {
	mirror: boolean;
	bids: Array<GetVaultMarketPredictionMarketResponseBookBids>;
	asks: Array<GetVaultMarketPredictionMarketResponseBookBids>;
	bestYesBid: number;
	bestYesAsk: number;
	bestNoBid: number;
}
export function GetVaultMarketPredictionMarketResponsePracticeBookFromJSON(json: any): GetVaultMarketPredictionMarketResponsePracticeBook {
	return GetVaultMarketPredictionMarketResponsePracticeBookFromJSONTyped(json, false);
}
export function GetVaultMarketPredictionMarketResponsePracticeBookFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketPredictionMarketResponsePracticeBook {
	if (json == null) return json;
	return {
		'mirror': json['mirror'],
		'bids': ((json['bids'] as Array<any>).map(GetVaultMarketPredictionMarketResponseBookBidsFromJSON)),
		'asks': ((json['asks'] as Array<any>).map(GetVaultMarketPredictionMarketResponseBookBidsFromJSON)),
		'bestYesBid': json['bestYesBid'],
		'bestYesAsk': json['bestYesAsk'],
		'bestNoBid': json['bestNoBid'],
	};
}
export function GetVaultMarketPredictionMarketResponsePracticeBookToJSON(value?: GetVaultMarketPredictionMarketResponsePracticeBook | null): any {
	if (value == null) return value;
	return {
		'mirror': value.mirror,
		'bids': ((value.bids as Array<any>).map(GetVaultMarketPredictionMarketResponseBookBidsToJSON)),
		'asks': ((value.asks as Array<any>).map(GetVaultMarketPredictionMarketResponseBookBidsToJSON)),
		'bestYesBid': value.bestYesBid,
		'bestYesAsk': value.bestYesAsk,
		'bestNoBid': value.bestNoBid,
	};
}
