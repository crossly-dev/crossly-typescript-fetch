import { exists } from '../../runtime.ts';
import { CreateVaultMarketInstantExitResponseQuoteLevels, CreateVaultMarketInstantExitResponseQuoteLevelsFromJSON, CreateVaultMarketInstantExitResponseQuoteLevelsToJSON } from './CreateVaultMarketInstantExitResponseQuoteLevels.ts';
import { CreateVaultMarketMmLpResponseKey, CreateVaultMarketMmLpResponseKeyFromJSON, CreateVaultMarketMmLpResponseKeyToJSON } from './CreateVaultMarketMmLpResponseKey.ts';
import { ListVaultMarketOffersItemInstantExit, ListVaultMarketOffersItemInstantExitFromJSON, ListVaultMarketOffersItemInstantExitToJSON } from './ListVaultMarketOffersItemInstantExit.ts';
export interface ListVaultMarketOffersItem {
	bookKey: string;
	key?: CreateVaultMarketMmLpResponseKey | null;
	unitsHeld: number;
	markCents?: number | null;
	bestBidCents?: number | null;
	unitsAtBest: number;
	totalBidUnits: number;
	depth: Array<CreateVaultMarketInstantExitResponseQuoteLevels>;
	shareOfMarkBps?: number | null;
	dealerBid: boolean;
	committedDealers: number;
	alertCents?: number | null;
	muted: boolean;
	instantExit: ListVaultMarketOffersItemInstantExit;
}
export function ListVaultMarketOffersItemFromJSON(json: any): ListVaultMarketOffersItem {
	return ListVaultMarketOffersItemFromJSONTyped(json, false);
}
export function ListVaultMarketOffersItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketOffersItem {
	if (json == null) return json;
	return {
		'bookKey': json['bookKey'],
		'key': !exists(json, 'key') ? undefined : CreateVaultMarketMmLpResponseKeyFromJSON(json['key']),
		'unitsHeld': json['unitsHeld'],
		'markCents': json['markCents'] ?? undefined,
		'bestBidCents': json['bestBidCents'] ?? undefined,
		'unitsAtBest': json['unitsAtBest'],
		'totalBidUnits': json['totalBidUnits'],
		'depth': ((json['depth'] as Array<any>).map(CreateVaultMarketInstantExitResponseQuoteLevelsFromJSON)),
		'shareOfMarkBps': json['shareOfMarkBps'] ?? undefined,
		'dealerBid': json['dealerBid'],
		'committedDealers': json['committedDealers'],
		'alertCents': json['alertCents'] ?? undefined,
		'muted': json['muted'],
		'instantExit': ListVaultMarketOffersItemInstantExitFromJSON(json['instantExit']),
	};
}
export function ListVaultMarketOffersItemToJSON(value?: ListVaultMarketOffersItem | null): any {
	if (value == null) return value;
	return {
		'bookKey': value.bookKey,
		'key': CreateVaultMarketMmLpResponseKeyToJSON(value.key),
		'unitsHeld': value.unitsHeld,
		'markCents': value.markCents,
		'bestBidCents': value.bestBidCents,
		'unitsAtBest': value.unitsAtBest,
		'totalBidUnits': value.totalBidUnits,
		'depth': ((value.depth as Array<any>).map(CreateVaultMarketInstantExitResponseQuoteLevelsToJSON)),
		'shareOfMarkBps': value.shareOfMarkBps,
		'dealerBid': value.dealerBid,
		'committedDealers': value.committedDealers,
		'alertCents': value.alertCents,
		'muted': value.muted,
		'instantExit': ListVaultMarketOffersItemInstantExitToJSON(value.instantExit),
	};
}
