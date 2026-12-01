import { ListVaultMarketSetGoalBasketsItemCounts, ListVaultMarketSetGoalBasketsItemCountsFromJSON, ListVaultMarketSetGoalBasketsItemCountsToJSON } from './ListVaultMarketSetGoalBasketsItemCounts.ts';
import { ListVaultMarketSetGoalBasketsItemLegs, ListVaultMarketSetGoalBasketsItemLegsFromJSON, ListVaultMarketSetGoalBasketsItemLegsToJSON } from './ListVaultMarketSetGoalBasketsItemLegs.ts';
export interface ListVaultMarketSetGoalBasketsItem {
	id: string;
	goalId: string;
	clientBasketId: string;
	status: ListVaultMarketSetGoalBasketsItemStatusEnum;
	endReason?: string | null;
	budgetCents: number;
	maxBpsOverMark: number;
	feeBoundBps: number;
	funding: ListVaultMarketSetGoalBasketsItemFundingEnum;
	source: string;
	committedCents: number;
	spentCents: number;
	leftCents: number;
	counts: ListVaultMarketSetGoalBasketsItemCounts;
	createdAt: string;
	endedAt?: string | null;
	legs: Array<ListVaultMarketSetGoalBasketsItemLegs>;
}
export enum ListVaultMarketSetGoalBasketsItemStatusEnum {
	Completed = 'completed',
	Cancelled = 'cancelled',
	Ended = 'ended',
	Working = 'working'
}/**
*/
export enum ListVaultMarketSetGoalBasketsItemFundingEnum {
	Card = 'card',
	Custodian = 'custodian'
}
export function ListVaultMarketSetGoalBasketsItemFromJSON(json: any): ListVaultMarketSetGoalBasketsItem {
	return ListVaultMarketSetGoalBasketsItemFromJSONTyped(json, false);
}
export function ListVaultMarketSetGoalBasketsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketSetGoalBasketsItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'goalId': json['goalId'],
		'clientBasketId': json['clientBasketId'],
		'status': json['status'],
		'endReason': json['endReason'] ?? undefined,
		'budgetCents': json['budgetCents'],
		'maxBpsOverMark': json['maxBpsOverMark'],
		'feeBoundBps': json['feeBoundBps'],
		'funding': json['funding'],
		'source': json['source'],
		'committedCents': json['committedCents'],
		'spentCents': json['spentCents'],
		'leftCents': json['leftCents'],
		'counts': ListVaultMarketSetGoalBasketsItemCountsFromJSON(json['counts']),
		'createdAt': json['createdAt'],
		'endedAt': json['endedAt'] ?? undefined,
		'legs': ((json['legs'] as Array<any>).map(ListVaultMarketSetGoalBasketsItemLegsFromJSON)),
	};
}
export function ListVaultMarketSetGoalBasketsItemToJSON(value?: ListVaultMarketSetGoalBasketsItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'goalId': value.goalId,
		'clientBasketId': value.clientBasketId,
		'status': value.status,
		'endReason': value.endReason,
		'budgetCents': value.budgetCents,
		'maxBpsOverMark': value.maxBpsOverMark,
		'feeBoundBps': value.feeBoundBps,
		'funding': value.funding,
		'source': value.source,
		'committedCents': value.committedCents,
		'spentCents': value.spentCents,
		'leftCents': value.leftCents,
		'counts': ListVaultMarketSetGoalBasketsItemCountsToJSON(value.counts),
		'createdAt': value.createdAt,
		'endedAt': value.endedAt,
		'legs': ((value.legs as Array<any>).map(ListVaultMarketSetGoalBasketsItemLegsToJSON)),
	};
}
