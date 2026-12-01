export interface GetBuyerVaultMarketPredictionEventResponseMarkets {
	id: string;
	ticker: string;
	title: string;
	shape: GetBuyerVaultMarketPredictionEventResponseMarketsShapeEnum;
	strike?: number | null;
	strikeLow?: number | null;
	strikeHigh?: number | null;
	status: string;
	yes: number;
	no: number;
	costCents: number;
}
export enum GetBuyerVaultMarketPredictionEventResponseMarketsShapeEnum {
	Range = 'range',
	Bucket = 'bucket',
	CloseAbove = 'close_above',
	CloseBelow = 'close_below',
	Touch = 'touch',
	Outperform = 'outperform'
}
export function GetBuyerVaultMarketPredictionEventResponseMarketsFromJSON(json: any): GetBuyerVaultMarketPredictionEventResponseMarkets {
	return GetBuyerVaultMarketPredictionEventResponseMarketsFromJSONTyped(json, false);
}
export function GetBuyerVaultMarketPredictionEventResponseMarketsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerVaultMarketPredictionEventResponseMarkets {
	if (json == null) return json;
	return {
		'id': json['id'],
		'ticker': json['ticker'],
		'title': json['title'],
		'shape': json['shape'],
		'strike': json['strike'] ?? undefined,
		'strikeLow': json['strikeLow'] ?? undefined,
		'strikeHigh': json['strikeHigh'] ?? undefined,
		'status': json['status'],
		'yes': json['yes'],
		'no': json['no'],
		'costCents': json['costCents'],
	};
}
export function GetBuyerVaultMarketPredictionEventResponseMarketsToJSON(value?: GetBuyerVaultMarketPredictionEventResponseMarkets | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'ticker': value.ticker,
		'title': value.title,
		'shape': value.shape,
		'strike': value.strike,
		'strikeLow': value.strikeLow,
		'strikeHigh': value.strikeHigh,
		'status': value.status,
		'yes': value.yes,
		'no': value.no,
		'costCents': value.costCents,
	};
}
