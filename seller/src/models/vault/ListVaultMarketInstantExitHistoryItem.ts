import { exists } from '../../runtime.ts';
import { CreateVaultMarketMmLpResponseKey, CreateVaultMarketMmLpResponseKeyFromJSON, CreateVaultMarketMmLpResponseKeyToJSON } from './CreateVaultMarketMmLpResponseKey.ts';
export interface ListVaultMarketInstantExitHistoryItem {
	key?: CreateVaultMarketMmLpResponseKey | null;
	createdAt: string;
	id: string;
	userId: string;
	status: string;
	orderId?: string | null;
	vaultItemId?: string | null;
	bookKey: string;
	markCents?: number | null;
	quotedCents: number;
	filledCents?: number | null;
}
export function ListVaultMarketInstantExitHistoryItemFromJSON(json: any): ListVaultMarketInstantExitHistoryItem {
	return ListVaultMarketInstantExitHistoryItemFromJSONTyped(json, false);
}
export function ListVaultMarketInstantExitHistoryItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketInstantExitHistoryItem {
	if (json == null) return json;
	return {
		'key': !exists(json, 'key') ? undefined : CreateVaultMarketMmLpResponseKeyFromJSON(json['key']),
		'createdAt': json['createdAt'],
		'id': json['id'],
		'userId': json['userId'],
		'status': json['status'],
		'orderId': json['orderId'] ?? undefined,
		'vaultItemId': json['vaultItemId'] ?? undefined,
		'bookKey': json['bookKey'],
		'markCents': json['markCents'] ?? undefined,
		'quotedCents': json['quotedCents'],
		'filledCents': json['filledCents'] ?? undefined,
	};
}
export function ListVaultMarketInstantExitHistoryItemToJSON(value?: ListVaultMarketInstantExitHistoryItem | null): any {
	if (value == null) return value;
	return {
		'key': CreateVaultMarketMmLpResponseKeyToJSON(value.key),
		'createdAt': value.createdAt,
		'id': value.id,
		'userId': value.userId,
		'status': value.status,
		'orderId': value.orderId,
		'vaultItemId': value.vaultItemId,
		'bookKey': value.bookKey,
		'markCents': value.markCents,
		'quotedCents': value.quotedCents,
		'filledCents': value.filledCents,
	};
}
