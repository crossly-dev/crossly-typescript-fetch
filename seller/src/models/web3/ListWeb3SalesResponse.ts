import { exists } from '../../runtime.ts';
import { ListWeb3SalesItem, ListWeb3SalesItemFromJSON, ListWeb3SalesItemToJSON } from './ListWeb3SalesItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListWeb3SalesResponse {
	/** The rows. */
	data: Array<ListWeb3SalesItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListWeb3SalesResponseFromJSON(json: any): ListWeb3SalesResponse {
	return ListWeb3SalesResponseFromJSONTyped(json, false);
}
export function ListWeb3SalesResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWeb3SalesResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListWeb3SalesItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListWeb3SalesResponseToJSON(value?: ListWeb3SalesResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListWeb3SalesItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
