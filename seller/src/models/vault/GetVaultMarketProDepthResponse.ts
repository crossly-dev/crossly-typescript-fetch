import { GetVaultMarketProDepthResponseAsks, GetVaultMarketProDepthResponseAsksFromJSON, GetVaultMarketProDepthResponseAsksToJSON } from './GetVaultMarketProDepthResponseAsks.ts';
import { GetVaultMarketProDepthResponseBids, GetVaultMarketProDepthResponseBidsFromJSON, GetVaultMarketProDepthResponseBidsToJSON } from './GetVaultMarketProDepthResponseBids.ts';
export interface GetVaultMarketProDepthResponse {
	bids: Array<GetVaultMarketProDepthResponseBids>;
	asks: Array<GetVaultMarketProDepthResponseAsks>;
	bestBidCents: number;
	bestAskCents: number;
	spreadCents?: number | null;
	bidUnits: number;
	askUnits: number;
}
export function GetVaultMarketProDepthResponseFromJSON(json: any): GetVaultMarketProDepthResponse {
	return GetVaultMarketProDepthResponseFromJSONTyped(json, false);
}
export function GetVaultMarketProDepthResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketProDepthResponse {
	if (json == null) return json;
	return {
		'bids': ((json['bids'] as Array<any>).map(GetVaultMarketProDepthResponseBidsFromJSON)),
		'asks': ((json['asks'] as Array<any>).map(GetVaultMarketProDepthResponseAsksFromJSON)),
		'bestBidCents': json['bestBidCents'],
		'bestAskCents': json['bestAskCents'],
		'spreadCents': json['spreadCents'] ?? undefined,
		'bidUnits': json['bidUnits'],
		'askUnits': json['askUnits'],
	};
}
export function GetVaultMarketProDepthResponseToJSON(value?: GetVaultMarketProDepthResponse | null): any {
	if (value == null) return value;
	return {
		'bids': ((value.bids as Array<any>).map(GetVaultMarketProDepthResponseBidsToJSON)),
		'asks': ((value.asks as Array<any>).map(GetVaultMarketProDepthResponseAsksToJSON)),
		'bestBidCents': value.bestBidCents,
		'bestAskCents': value.bestAskCents,
		'spreadCents': value.spreadCents,
		'bidUnits': value.bidUnits,
		'askUnits': value.askUnits,
	};
}
