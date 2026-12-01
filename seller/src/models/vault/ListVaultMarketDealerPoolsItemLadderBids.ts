export interface ListVaultMarketDealerPoolsItemLadderBids {
	side: ListVaultMarketDealerPoolsItemLadderBidsSideEnum;
	/** 0 = nearest the spot. */
	level: number;
	priceCents: number;
	/** Spot once this level fills. */
	spotAfterCents: number;
}
export enum ListVaultMarketDealerPoolsItemLadderBidsSideEnum {
	Ask = 'ask',
	Bid = 'bid'
}
export function ListVaultMarketDealerPoolsItemLadderBidsFromJSON(json: any): ListVaultMarketDealerPoolsItemLadderBids {
	return ListVaultMarketDealerPoolsItemLadderBidsFromJSONTyped(json, false);
}
export function ListVaultMarketDealerPoolsItemLadderBidsFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketDealerPoolsItemLadderBids {
	if (json == null) return json;
	return {
		'side': json['side'],
		'level': json['level'],
		'priceCents': json['priceCents'],
		'spotAfterCents': json['spotAfterCents'],
	};
}
export function ListVaultMarketDealerPoolsItemLadderBidsToJSON(value?: ListVaultMarketDealerPoolsItemLadderBids | null): any {
	if (value == null) return value;
	return {
		'side': value.side,
		'level': value.level,
		'priceCents': value.priceCents,
		'spotAfterCents': value.spotAfterCents,
	};
}
