import { CreateVaultMarketInstantExitResponseQuoteLevels, CreateVaultMarketInstantExitResponseQuoteLevelsFromJSON, CreateVaultMarketInstantExitResponseQuoteLevelsToJSON } from './CreateVaultMarketInstantExitResponseQuoteLevels.ts';
export interface GetVaultMarketInstantExitResponse {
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
	levels: Array<CreateVaultMarketInstantExitResponseQuoteLevels>;
	/** The lowest share of the mark this key's Instant Exit sells at (its tier's band). */
	floorBps: number;
	vaultItemId: string;
}
export function GetVaultMarketInstantExitResponseFromJSON(json: any): GetVaultMarketInstantExitResponse {
	return GetVaultMarketInstantExitResponseFromJSONTyped(json, false);
}
export function GetVaultMarketInstantExitResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketInstantExitResponse {
	if (json == null) return json;
	return {
		'available': json['available'],
		'reason': json['reason'] ?? undefined,
		'bookKey': json['bookKey'],
		'markCents': json['markCents'] ?? undefined,
		'bestBidCents': json['bestBidCents'] ?? undefined,
		'unitsAtBest': json['unitsAtBest'],
		'shareOfMarkBps': json['shareOfMarkBps'] ?? undefined,
		'dealerBid': json['dealerBid'],
		'committedDealers': json['committedDealers'],
		'levels': ((json['levels'] as Array<any>).map(CreateVaultMarketInstantExitResponseQuoteLevelsFromJSON)),
		'floorBps': json['floorBps'],
		'vaultItemId': json['vaultItemId'],
	};
}
export function GetVaultMarketInstantExitResponseToJSON(value?: GetVaultMarketInstantExitResponse | null): any {
	if (value == null) return value;
	return {
		'available': value.available,
		'reason': value.reason,
		'bookKey': value.bookKey,
		'markCents': value.markCents,
		'bestBidCents': value.bestBidCents,
		'unitsAtBest': value.unitsAtBest,
		'shareOfMarkBps': value.shareOfMarkBps,
		'dealerBid': value.dealerBid,
		'committedDealers': value.committedDealers,
		'levels': ((value.levels as Array<any>).map(CreateVaultMarketInstantExitResponseQuoteLevelsToJSON)),
		'floorBps': value.floorBps,
		'vaultItemId': value.vaultItemId,
	};
}
