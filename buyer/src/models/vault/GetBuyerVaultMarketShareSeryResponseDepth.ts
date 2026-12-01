import { GetBuyerVaultMarketShareSeryResponseDepthBids, GetBuyerVaultMarketShareSeryResponseDepthBidsFromJSON, GetBuyerVaultMarketShareSeryResponseDepthBidsToJSON } from './GetBuyerVaultMarketShareSeryResponseDepthBids.ts';
export interface GetBuyerVaultMarketShareSeryResponseDepth {
	bids: Array<GetBuyerVaultMarketShareSeryResponseDepthBids>;
	asks: Array<GetBuyerVaultMarketShareSeryResponseDepthBids>;
	bestBidCents: number;
	bestAskCents: number;
}
export function GetBuyerVaultMarketShareSeryResponseDepthFromJSON(json: any): GetBuyerVaultMarketShareSeryResponseDepth {
	return GetBuyerVaultMarketShareSeryResponseDepthFromJSONTyped(json, false);
}
export function GetBuyerVaultMarketShareSeryResponseDepthFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerVaultMarketShareSeryResponseDepth {
	if (json == null) return json;
	return {
		'bids': ((json['bids'] as Array<any>).map(GetBuyerVaultMarketShareSeryResponseDepthBidsFromJSON)),
		'asks': ((json['asks'] as Array<any>).map(GetBuyerVaultMarketShareSeryResponseDepthBidsFromJSON)),
		'bestBidCents': json['bestBidCents'],
		'bestAskCents': json['bestAskCents'],
	};
}
export function GetBuyerVaultMarketShareSeryResponseDepthToJSON(value?: GetBuyerVaultMarketShareSeryResponseDepth | null): any {
	if (value == null) return value;
	return {
		'bids': ((value.bids as Array<any>).map(GetBuyerVaultMarketShareSeryResponseDepthBidsToJSON)),
		'asks': ((value.asks as Array<any>).map(GetBuyerVaultMarketShareSeryResponseDepthBidsToJSON)),
		'bestBidCents': value.bestBidCents,
		'bestAskCents': value.bestAskCents,
	};
}
