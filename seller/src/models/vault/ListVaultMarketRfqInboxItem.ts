import { exists } from '../../runtime.ts';
import { CreateVaultMarketMmLpResponseKey, CreateVaultMarketMmLpResponseKeyFromJSON, CreateVaultMarketMmLpResponseKeyToJSON } from './CreateVaultMarketMmLpResponseKey.ts';
import { ListVaultMarketRfqInboxItemMyAnswer, ListVaultMarketRfqInboxItemMyAnswerFromJSON, ListVaultMarketRfqInboxItemMyAnswerToJSON } from './ListVaultMarketRfqInboxItemMyAnswer.ts';
export interface ListVaultMarketRfqInboxItem {
	invitedAs: string;
	myAnswer?: ListVaultMarketRfqInboxItemMyAnswer | null;
	limitCents?: number | null;
	funding?: string | null;
	blockId?: string | null;
	failReason?: string | null;
	id: string;
	bookKey: string;
	key?: CreateVaultMarketMmLpResponseKey | null;
	side: ListVaultMarketRfqInboxItemSideEnum;
	quantity: number;
	status: string;
	expiresAt: string;
	createdAt: string;
	closedAt?: string | null;
}
export enum ListVaultMarketRfqInboxItemSideEnum {
	Buy = 'buy',
	Sell = 'sell'
}
export function ListVaultMarketRfqInboxItemFromJSON(json: any): ListVaultMarketRfqInboxItem {
	return ListVaultMarketRfqInboxItemFromJSONTyped(json, false);
}
export function ListVaultMarketRfqInboxItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketRfqInboxItem {
	if (json == null) return json;
	return {
		'invitedAs': json['invitedAs'],
		'myAnswer': !exists(json, 'myAnswer') ? undefined : ListVaultMarketRfqInboxItemMyAnswerFromJSON(json['myAnswer']),
		'limitCents': json['limitCents'] ?? undefined,
		'funding': json['funding'] ?? undefined,
		'blockId': json['blockId'] ?? undefined,
		'failReason': json['failReason'] ?? undefined,
		'id': json['id'],
		'bookKey': json['bookKey'],
		'key': !exists(json, 'key') ? undefined : CreateVaultMarketMmLpResponseKeyFromJSON(json['key']),
		'side': json['side'],
		'quantity': json['quantity'],
		'status': json['status'],
		'expiresAt': json['expiresAt'],
		'createdAt': json['createdAt'],
		'closedAt': json['closedAt'] ?? undefined,
	};
}
export function ListVaultMarketRfqInboxItemToJSON(value?: ListVaultMarketRfqInboxItem | null): any {
	if (value == null) return value;
	return {
		'invitedAs': value.invitedAs,
		'myAnswer': ListVaultMarketRfqInboxItemMyAnswerToJSON(value.myAnswer),
		'limitCents': value.limitCents,
		'funding': value.funding,
		'blockId': value.blockId,
		'failReason': value.failReason,
		'id': value.id,
		'bookKey': value.bookKey,
		'key': CreateVaultMarketMmLpResponseKeyToJSON(value.key),
		'side': value.side,
		'quantity': value.quantity,
		'status': value.status,
		'expiresAt': value.expiresAt,
		'createdAt': value.createdAt,
		'closedAt': value.closedAt,
	};
}
