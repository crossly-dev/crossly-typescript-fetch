import { ListBuyerVaultMarketShareAutoInvestItemTargets, ListBuyerVaultMarketShareAutoInvestItemTargetsFromJSON, ListBuyerVaultMarketShareAutoInvestItemTargetsToJSON } from './ListBuyerVaultMarketShareAutoInvestItemTargets.ts';
export interface ListBuyerVaultMarketShareAutoInvestItem {
	id: string;
	venue: string;
	practice: boolean;
	targetKind: ListBuyerVaultMarketShareAutoInvestItemTargetKindEnum;
	basketId?: string | null;
	targets: Array<ListBuyerVaultMarketShareAutoInvestItemTargets>;
	amountCents: number;
	every: ListBuyerVaultMarketShareAutoInvestItemEveryEnum;
	carryCents: number;
	maxPremiumBps: number;
	rebalance: boolean;
	status: ListBuyerVaultMarketShareAutoInvestItemStatusEnum;
	nextRunAt?: string | null;
	lastRunAt?: string | null;
	createdAt: string;
	note: string;
}
export enum ListBuyerVaultMarketShareAutoInvestItemTargetKindEnum {
	Series = 'series',
	Basket = 'basket'
}/**
*/
export enum ListBuyerVaultMarketShareAutoInvestItemEveryEnum {
	Weekly = 'weekly',
	Monthly = 'monthly'
}/**
*/
export enum ListBuyerVaultMarketShareAutoInvestItemStatusEnum {
	Active = 'active',
	Paused = 'paused',
	Cancelled = 'cancelled'
}
export function ListBuyerVaultMarketShareAutoInvestItemFromJSON(json: any): ListBuyerVaultMarketShareAutoInvestItem {
	return ListBuyerVaultMarketShareAutoInvestItemFromJSONTyped(json, false);
}
export function ListBuyerVaultMarketShareAutoInvestItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerVaultMarketShareAutoInvestItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'venue': json['venue'],
		'practice': json['practice'],
		'targetKind': json['targetKind'],
		'basketId': json['basketId'] ?? undefined,
		'targets': ((json['targets'] as Array<any>).map(ListBuyerVaultMarketShareAutoInvestItemTargetsFromJSON)),
		'amountCents': json['amountCents'],
		'every': json['every'],
		'carryCents': json['carryCents'],
		'maxPremiumBps': json['maxPremiumBps'],
		'rebalance': json['rebalance'],
		'status': json['status'],
		'nextRunAt': json['nextRunAt'] ?? undefined,
		'lastRunAt': json['lastRunAt'] ?? undefined,
		'createdAt': json['createdAt'],
		'note': json['note'],
	};
}
export function ListBuyerVaultMarketShareAutoInvestItemToJSON(value?: ListBuyerVaultMarketShareAutoInvestItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'venue': value.venue,
		'practice': value.practice,
		'targetKind': value.targetKind,
		'basketId': value.basketId,
		'targets': ((value.targets as Array<any>).map(ListBuyerVaultMarketShareAutoInvestItemTargetsToJSON)),
		'amountCents': value.amountCents,
		'every': value.every,
		'carryCents': value.carryCents,
		'maxPremiumBps': value.maxPremiumBps,
		'rebalance': value.rebalance,
		'status': value.status,
		'nextRunAt': value.nextRunAt,
		'lastRunAt': value.lastRunAt,
		'createdAt': value.createdAt,
		'note': value.note,
	};
}
