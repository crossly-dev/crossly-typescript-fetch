import { GetVaultMarketShareSeryBookResponseBids, GetVaultMarketShareSeryBookResponseBidsFromJSON, GetVaultMarketShareSeryBookResponseBidsToJSON } from './GetVaultMarketShareSeryBookResponseBids.ts';
export interface GetVaultMarketShareSeryBookResponse {
	bids: Array<GetVaultMarketShareSeryBookResponseBids>;
	asks: Array<GetVaultMarketShareSeryBookResponseBids>;
	bestBidCents: number;
	bestAskCents: number;
}
export function GetVaultMarketShareSeryBookResponseFromJSON(json: any): GetVaultMarketShareSeryBookResponse {
	return GetVaultMarketShareSeryBookResponseFromJSONTyped(json, false);
}
export function GetVaultMarketShareSeryBookResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketShareSeryBookResponse {
	if (json == null) return json;
	return {
		'bids': ((json['bids'] as Array<any>).map(GetVaultMarketShareSeryBookResponseBidsFromJSON)),
		'asks': ((json['asks'] as Array<any>).map(GetVaultMarketShareSeryBookResponseBidsFromJSON)),
		'bestBidCents': json['bestBidCents'],
		'bestAskCents': json['bestAskCents'],
	};
}
export function GetVaultMarketShareSeryBookResponseToJSON(value?: GetVaultMarketShareSeryBookResponse | null): any {
	if (value == null) return value;
	return {
		'bids': ((value.bids as Array<any>).map(GetVaultMarketShareSeryBookResponseBidsToJSON)),
		'asks': ((value.asks as Array<any>).map(GetVaultMarketShareSeryBookResponseBidsToJSON)),
		'bestBidCents': value.bestBidCents,
		'bestAskCents': value.bestAskCents,
	};
}
