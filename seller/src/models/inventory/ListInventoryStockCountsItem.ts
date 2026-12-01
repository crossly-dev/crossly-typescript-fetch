import { exists } from '../../runtime.ts';
import { ListInventoryStockCountsItemApplySummary, ListInventoryStockCountsItemApplySummaryFromJSON, ListInventoryStockCountsItemApplySummaryToJSON } from './ListInventoryStockCountsItemApplySummary.ts';
export interface ListInventoryStockCountsItem {
	id: string;
	storeId?: string | null;
	scope: ListInventoryStockCountsItemScopeEnum;
	/** The location or label; null for `all`. */
	scopeValue?: string | null;
	name: string;
	status: ListInventoryStockCountsItemStatusEnum;
	note?: string | null;
	/** Item lines (unit lines are not counted here). */
	itemLines: number;
	/** Item lines counted at least once (scanned or typed). */
	countedLines: number;
	createdAt: string;
	updatedAt: string;
	appliedAt?: string | null;
	cancelledAt?: string | null;
	applySummary?: ListInventoryStockCountsItemApplySummary | null;
}
export enum ListInventoryStockCountsItemScopeEnum {
	All = 'all',
	Label = 'label',
	Location = 'location'
}/**
*/
export enum ListInventoryStockCountsItemStatusEnum {
	Cancelled = 'cancelled',
	Open = 'open',
	Applied = 'applied',
	Reviewing = 'reviewing'
}
export function ListInventoryStockCountsItemFromJSON(json: any): ListInventoryStockCountsItem {
	return ListInventoryStockCountsItemFromJSONTyped(json, false);
}
export function ListInventoryStockCountsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListInventoryStockCountsItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'storeId': json['storeId'] ?? undefined,
		'scope': json['scope'],
		'scopeValue': json['scopeValue'] ?? undefined,
		'name': json['name'],
		'status': json['status'],
		'note': json['note'] ?? undefined,
		'itemLines': json['itemLines'],
		'countedLines': json['countedLines'],
		'createdAt': json['createdAt'],
		'updatedAt': json['updatedAt'],
		'appliedAt': json['appliedAt'] ?? undefined,
		'cancelledAt': json['cancelledAt'] ?? undefined,
		'applySummary': !exists(json, 'applySummary') ? undefined : ListInventoryStockCountsItemApplySummaryFromJSON(json['applySummary']),
	};
}
export function ListInventoryStockCountsItemToJSON(value?: ListInventoryStockCountsItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'storeId': value.storeId,
		'scope': value.scope,
		'scopeValue': value.scopeValue,
		'name': value.name,
		'status': value.status,
		'note': value.note,
		'itemLines': value.itemLines,
		'countedLines': value.countedLines,
		'createdAt': value.createdAt,
		'updatedAt': value.updatedAt,
		'appliedAt': value.appliedAt,
		'cancelledAt': value.cancelledAt,
		'applySummary': ListInventoryStockCountsItemApplySummaryToJSON(value.applySummary),
	};
}
