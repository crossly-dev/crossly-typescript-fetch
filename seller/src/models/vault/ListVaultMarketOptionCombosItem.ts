import { ListVaultMarketOptionCombosItemLegs, ListVaultMarketOptionCombosItemLegsFromJSON, ListVaultMarketOptionCombosItemLegsToJSON } from './ListVaultMarketOptionCombosItemLegs.ts';
export interface ListVaultMarketOptionCombosItem {
	id: string;
	venue: ListVaultMarketOptionCombosItemVenueEnum;
	strategy: string;
	comboKey: string;
	side: ListVaultMarketOptionCombosItemSideEnum;
	/** The legs as you hold them. */
	legs: Array<ListVaultMarketOptionCombosItemLegs>;
	/** Per combo unit, in your terms: + you pay (a debit), - you receive (a credit). */
	netCents: number;
	canonicalPriceCents: number;
	qtyMilli: number;
	filledMilli: number;
	tif: ListVaultMarketOptionCombosItemTifEnum;
	expiresAt?: string | null;
	status: ListVaultMarketOptionCombosItemStatusEnum;
	cancelReason?: string | null;
	rollOfPositionId?: string | null;
	clientOrderId?: string | null;
	holderAccountId?: string | null;
	createdAt: string;
	updatedAt: string;
}
export enum ListVaultMarketOptionCombosItemVenueEnum {
	Self = 'self',
	Partner = 'partner',
	Paper = 'paper'
}/**
*/
export enum ListVaultMarketOptionCombosItemSideEnum {
	Buy = 'buy',
	Sell = 'sell'
}/**
*/
export enum ListVaultMarketOptionCombosItemTifEnum {
	Gtc = 'gtc',
	Gtd = 'gtd',
	Ioc = 'ioc'
}/**
*/
export enum ListVaultMarketOptionCombosItemStatusEnum {
	Cancelled = 'cancelled',
	Rejected = 'rejected',
	Filled = 'filled',
	Working = 'working',
	PartiallyFilled = 'partially_filled'
}
export function ListVaultMarketOptionCombosItemFromJSON(json: any): ListVaultMarketOptionCombosItem {
	return ListVaultMarketOptionCombosItemFromJSONTyped(json, false);
}
export function ListVaultMarketOptionCombosItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketOptionCombosItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'venue': json['venue'],
		'strategy': json['strategy'],
		'comboKey': json['comboKey'],
		'side': json['side'],
		'legs': ((json['legs'] as Array<any>).map(ListVaultMarketOptionCombosItemLegsFromJSON)),
		'netCents': json['netCents'],
		'canonicalPriceCents': json['canonicalPriceCents'],
		'qtyMilli': json['qtyMilli'],
		'filledMilli': json['filledMilli'],
		'tif': json['tif'],
		'expiresAt': json['expiresAt'] ?? undefined,
		'status': json['status'],
		'cancelReason': json['cancelReason'] ?? undefined,
		'rollOfPositionId': json['rollOfPositionId'] ?? undefined,
		'clientOrderId': json['clientOrderId'] ?? undefined,
		'holderAccountId': json['holderAccountId'] ?? undefined,
		'createdAt': json['createdAt'],
		'updatedAt': json['updatedAt'],
	};
}
export function ListVaultMarketOptionCombosItemToJSON(value?: ListVaultMarketOptionCombosItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'venue': value.venue,
		'strategy': value.strategy,
		'comboKey': value.comboKey,
		'side': value.side,
		'legs': ((value.legs as Array<any>).map(ListVaultMarketOptionCombosItemLegsToJSON)),
		'netCents': value.netCents,
		'canonicalPriceCents': value.canonicalPriceCents,
		'qtyMilli': value.qtyMilli,
		'filledMilli': value.filledMilli,
		'tif': value.tif,
		'expiresAt': value.expiresAt,
		'status': value.status,
		'cancelReason': value.cancelReason,
		'rollOfPositionId': value.rollOfPositionId,
		'clientOrderId': value.clientOrderId,
		'holderAccountId': value.holderAccountId,
		'createdAt': value.createdAt,
		'updatedAt': value.updatedAt,
	};
}
