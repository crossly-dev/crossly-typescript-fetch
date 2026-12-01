import { exists } from '../../runtime.ts';
import { ListVaultMarketBlocksItemLines, ListVaultMarketBlocksItemLinesFromJSON, ListVaultMarketBlocksItemLinesToJSON } from './ListVaultMarketBlocksItemLines.ts';
import { ListVaultMarketBlocksItemOrder, ListVaultMarketBlocksItemOrderFromJSON, ListVaultMarketBlocksItemOrderToJSON } from './ListVaultMarketBlocksItemOrder.ts';
export interface ListVaultMarketBlocksItem {
	orderId: string;
	entityId: string;
	status: string;
	note?: string | null;
	fixAllocId?: string | null;
	order?: ListVaultMarketBlocksItemOrder | null;
	lines: Array<ListVaultMarketBlocksItemLines>;
	createdAt: string;
	allocatedAt?: string | null;
	method: string;
}
export function ListVaultMarketBlocksItemFromJSON(json: any): ListVaultMarketBlocksItem {
	return ListVaultMarketBlocksItemFromJSONTyped(json, false);
}
export function ListVaultMarketBlocksItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketBlocksItem {
	if (json == null) return json;
	return {
		'orderId': json['orderId'],
		'entityId': json['entityId'],
		'status': json['status'],
		'note': json['note'] ?? undefined,
		'fixAllocId': json['fixAllocId'] ?? undefined,
		'order': !exists(json, 'order') ? undefined : ListVaultMarketBlocksItemOrderFromJSON(json['order']),
		'lines': ((json['lines'] as Array<any>).map(ListVaultMarketBlocksItemLinesFromJSON)),
		'createdAt': json['createdAt'],
		'allocatedAt': json['allocatedAt'] ?? undefined,
		'method': json['method'],
	};
}
export function ListVaultMarketBlocksItemToJSON(value?: ListVaultMarketBlocksItem | null): any {
	if (value == null) return value;
	return {
		'orderId': value.orderId,
		'entityId': value.entityId,
		'status': value.status,
		'note': value.note,
		'fixAllocId': value.fixAllocId,
		'order': ListVaultMarketBlocksItemOrderToJSON(value.order),
		'lines': ((value.lines as Array<any>).map(ListVaultMarketBlocksItemLinesToJSON)),
		'createdAt': value.createdAt,
		'allocatedAt': value.allocatedAt,
		'method': value.method,
	};
}
