import { ListVaultMarketPredictionCombosItemLegs, ListVaultMarketPredictionCombosItemLegsFromJSON, ListVaultMarketPredictionCombosItemLegsToJSON } from './ListVaultMarketPredictionCombosItemLegs.ts';
export interface ListVaultMarketPredictionCombosItem {
	id: string;
	venue: ListVaultMarketPredictionCombosItemVenueEnum;
	playMoney: boolean;
	role?: string | null;
	contracts: number;
	priceCents: number;
	priceBps: number;
	buyerStakeCents: number;
	makerStakeCents: number;
	potCents: number;
	feeCents: number;
	yourStakeCents?: number | null;
	legs: Array<ListVaultMarketPredictionCombosItemLegs>;
	adjustments: Array<{ [key: string]: any; }>;
	status: ListVaultMarketPredictionCombosItemStatusEnum;
	payoutCents?: number | null;
	youWon?: boolean | null;
	settledAt?: string | null;
	createdAt: string;
	rule: string;
}
export enum ListVaultMarketPredictionCombosItemVenueEnum {
	Self = 'self',
	Partner = 'partner',
	Paper = 'paper'
}/**
*/
export enum ListVaultMarketPredictionCombosItemStatusEnum {
	Open = 'open',
	Void = 'void',
	Won = 'won',
	Lost = 'lost'
}
export function ListVaultMarketPredictionCombosItemFromJSON(json: any): ListVaultMarketPredictionCombosItem {
	return ListVaultMarketPredictionCombosItemFromJSONTyped(json, false);
}
export function ListVaultMarketPredictionCombosItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketPredictionCombosItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'venue': json['venue'],
		'playMoney': json['playMoney'],
		'role': json['role'] ?? undefined,
		'contracts': json['contracts'],
		'priceCents': json['priceCents'],
		'priceBps': json['priceBps'],
		'buyerStakeCents': json['buyerStakeCents'],
		'makerStakeCents': json['makerStakeCents'],
		'potCents': json['potCents'],
		'feeCents': json['feeCents'],
		'yourStakeCents': json['yourStakeCents'] ?? undefined,
		'legs': ((json['legs'] as Array<any>).map(ListVaultMarketPredictionCombosItemLegsFromJSON)),
		'adjustments': json['adjustments'],
		'status': json['status'],
		'payoutCents': json['payoutCents'] ?? undefined,
		'youWon': json['youWon'] ?? undefined,
		'settledAt': json['settledAt'] ?? undefined,
		'createdAt': json['createdAt'],
		'rule': json['rule'],
	};
}
export function ListVaultMarketPredictionCombosItemToJSON(value?: ListVaultMarketPredictionCombosItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'venue': value.venue,
		'playMoney': value.playMoney,
		'role': value.role,
		'contracts': value.contracts,
		'priceCents': value.priceCents,
		'priceBps': value.priceBps,
		'buyerStakeCents': value.buyerStakeCents,
		'makerStakeCents': value.makerStakeCents,
		'potCents': value.potCents,
		'feeCents': value.feeCents,
		'yourStakeCents': value.yourStakeCents,
		'legs': ((value.legs as Array<any>).map(ListVaultMarketPredictionCombosItemLegsToJSON)),
		'adjustments': value.adjustments,
		'status': value.status,
		'payoutCents': value.payoutCents,
		'youWon': value.youWon,
		'settledAt': value.settledAt,
		'createdAt': value.createdAt,
		'rule': value.rule,
	};
}
