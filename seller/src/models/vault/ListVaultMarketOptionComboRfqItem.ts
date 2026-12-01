import { exists } from '../../runtime.ts';
import { ListVaultMarketOptionCombosItemLegs, ListVaultMarketOptionCombosItemLegsFromJSON, ListVaultMarketOptionCombosItemLegsToJSON } from './ListVaultMarketOptionCombosItemLegs.ts';
export interface ListVaultMarketOptionComboRfqItem {
	id: string;
	createdAt: Date;
	expiresAt: Date;
	status: ListVaultMarketOptionComboRfqItemStatusEnum;
	closedAt?: Date | null;
	seriesId: string;
	holderAccountId?: string | null;
	side: ListVaultMarketOptionComboRfqItemSideEnum;
	strategy: string;
	comboKey: string;
	legs: Array<ListVaultMarketOptionCombosItemLegs>;
	qtyMilli: number;
	limitCents?: number | null;
	requesterUserId: string;
	comboFillId?: string | null;
}
export enum ListVaultMarketOptionComboRfqItemStatusEnum {
	Expired = 'expired',
	Cancelled = 'cancelled',
	Open = 'open',
	Filled = 'filled'
}/**
*/
export enum ListVaultMarketOptionComboRfqItemSideEnum {
	Buy = 'buy',
	Sell = 'sell'
}
export function ListVaultMarketOptionComboRfqItemFromJSON(json: any): ListVaultMarketOptionComboRfqItem {
	return ListVaultMarketOptionComboRfqItemFromJSONTyped(json, false);
}
export function ListVaultMarketOptionComboRfqItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketOptionComboRfqItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'createdAt': (new Date(json['createdAt'])),
		'expiresAt': (new Date(json['expiresAt'])),
		'status': json['status'],
		'closedAt': !exists(json, 'closedAt') ? undefined : (json['closedAt'] === null ? null : new Date(json['closedAt'])),
		'seriesId': json['seriesId'],
		'holderAccountId': json['holderAccountId'] ?? undefined,
		'side': json['side'],
		'strategy': json['strategy'],
		'comboKey': json['comboKey'],
		'legs': ((json['legs'] as Array<any>).map(ListVaultMarketOptionCombosItemLegsFromJSON)),
		'qtyMilli': json['qtyMilli'],
		'limitCents': json['limitCents'] ?? undefined,
		'requesterUserId': json['requesterUserId'],
		'comboFillId': json['comboFillId'] ?? undefined,
	};
}
export function ListVaultMarketOptionComboRfqItemToJSON(value?: ListVaultMarketOptionComboRfqItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'createdAt': (value.createdAt.toISOString()),
		'expiresAt': (value.expiresAt.toISOString()),
		'status': value.status,
		'closedAt': value.closedAt === undefined ? undefined : (value.closedAt === null ? null : value.closedAt.toISOString()),
		'seriesId': value.seriesId,
		'holderAccountId': value.holderAccountId,
		'side': value.side,
		'strategy': value.strategy,
		'comboKey': value.comboKey,
		'legs': ((value.legs as Array<any>).map(ListVaultMarketOptionCombosItemLegsToJSON)),
		'qtyMilli': value.qtyMilli,
		'limitCents': value.limitCents,
		'requesterUserId': value.requesterUserId,
		'comboFillId': value.comboFillId,
	};
}
