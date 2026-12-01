import { GetBuyerVaultMarketInstantExitResponseLevels, GetBuyerVaultMarketInstantExitResponseLevelsFromJSON, GetBuyerVaultMarketInstantExitResponseLevelsToJSON } from './GetBuyerVaultMarketInstantExitResponseLevels.ts';
export interface ListBuyerVaultMarketInstantExitItem {
	unitsHeld: number;
	sellableUnitIds: Array<string>;
	available: boolean;
	reason?: string | null;
	bookKey: string;
	markCents?: number | null;
	bestBidCents?: number | null;
	/** Units bid at the best price (how many can go at once). */
	unitsAtBest: number;
	shareOfMarkBps?: number | null;
	/** A verified dealer's standing bid is at the best price. */
	dealerBid: boolean;
	/** Dealers keeping an Instant Exit band on this key right now. */
	committedDealers: number;
	levels: Array<GetBuyerVaultMarketInstantExitResponseLevels>;
	/** The lowest share of the mark this key's Instant Exit sells at (its tier's band). */
	floorBps: number;
}
export function ListBuyerVaultMarketInstantExitItemFromJSON(json: any): ListBuyerVaultMarketInstantExitItem {
	return ListBuyerVaultMarketInstantExitItemFromJSONTyped(json, false);
}
export function ListBuyerVaultMarketInstantExitItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerVaultMarketInstantExitItem {
	if (json == null) return json;
	return {
		'unitsHeld': json['unitsHeld'],
		'sellableUnitIds': json['sellableUnitIds'],
		'available': json['available'],
		'reason': json['reason'] ?? undefined,
		'bookKey': json['bookKey'],
		'markCents': json['markCents'] ?? undefined,
		'bestBidCents': json['bestBidCents'] ?? undefined,
		'unitsAtBest': json['unitsAtBest'],
		'shareOfMarkBps': json['shareOfMarkBps'] ?? undefined,
		'dealerBid': json['dealerBid'],
		'committedDealers': json['committedDealers'],
		'levels': ((json['levels'] as Array<any>).map(GetBuyerVaultMarketInstantExitResponseLevelsFromJSON)),
		'floorBps': json['floorBps'],
	};
}
export function ListBuyerVaultMarketInstantExitItemToJSON(value?: ListBuyerVaultMarketInstantExitItem | null): any {
	if (value == null) return value;
	return {
		'unitsHeld': value.unitsHeld,
		'sellableUnitIds': value.sellableUnitIds,
		'available': value.available,
		'reason': value.reason,
		'bookKey': value.bookKey,
		'markCents': value.markCents,
		'bestBidCents': value.bestBidCents,
		'unitsAtBest': value.unitsAtBest,
		'shareOfMarkBps': value.shareOfMarkBps,
		'dealerBid': value.dealerBid,
		'committedDealers': value.committedDealers,
		'levels': ((value.levels as Array<any>).map(GetBuyerVaultMarketInstantExitResponseLevelsToJSON)),
		'floorBps': value.floorBps,
	};
}
