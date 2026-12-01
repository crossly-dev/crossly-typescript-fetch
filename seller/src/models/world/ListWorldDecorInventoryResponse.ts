import { exists } from '../../runtime.ts';
import { ListWorldDecorInventoryItem, ListWorldDecorInventoryItemFromJSON, ListWorldDecorInventoryItemToJSON } from './ListWorldDecorInventoryItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListWorldDecorInventoryResponse {
	/** The rows. */
	data: Array<ListWorldDecorInventoryItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListWorldDecorInventoryResponseFromJSON(json: any): ListWorldDecorInventoryResponse {
	return ListWorldDecorInventoryResponseFromJSONTyped(json, false);
}
export function ListWorldDecorInventoryResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldDecorInventoryResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListWorldDecorInventoryItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListWorldDecorInventoryResponseToJSON(value?: ListWorldDecorInventoryResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListWorldDecorInventoryItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
