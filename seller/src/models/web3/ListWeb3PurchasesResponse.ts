import { exists } from '../../runtime.ts';
import { ListWeb3PurchasesItem, ListWeb3PurchasesItemFromJSON, ListWeb3PurchasesItemToJSON } from './ListWeb3PurchasesItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListWeb3PurchasesResponse {
	/** The rows. */
	data: Array<ListWeb3PurchasesItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListWeb3PurchasesResponseFromJSON(json: any): ListWeb3PurchasesResponse {
	return ListWeb3PurchasesResponseFromJSONTyped(json, false);
}
export function ListWeb3PurchasesResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWeb3PurchasesResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListWeb3PurchasesItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListWeb3PurchasesResponseToJSON(value?: ListWeb3PurchasesResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListWeb3PurchasesItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
