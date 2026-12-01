import { exists } from '../../runtime.ts';
import { ListWorldCosmInventoryItem, ListWorldCosmInventoryItemFromJSON, ListWorldCosmInventoryItemToJSON } from './ListWorldCosmInventoryItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListWorldCosmInventoryResponse {
	/** The rows. */
	data: Array<ListWorldCosmInventoryItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListWorldCosmInventoryResponseFromJSON(json: any): ListWorldCosmInventoryResponse {
	return ListWorldCosmInventoryResponseFromJSONTyped(json, false);
}
export function ListWorldCosmInventoryResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldCosmInventoryResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListWorldCosmInventoryItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListWorldCosmInventoryResponseToJSON(value?: ListWorldCosmInventoryResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListWorldCosmInventoryItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
