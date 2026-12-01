import { exists } from '../../runtime.ts';
import { ListWholesaleInvoicesItem, ListWholesaleInvoicesItemFromJSON, ListWholesaleInvoicesItemToJSON } from './ListWholesaleInvoicesItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListWholesaleInvoicesResponse {
	/** The rows. */
	data: Array<ListWholesaleInvoicesItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListWholesaleInvoicesResponseFromJSON(json: any): ListWholesaleInvoicesResponse {
	return ListWholesaleInvoicesResponseFromJSONTyped(json, false);
}
export function ListWholesaleInvoicesResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWholesaleInvoicesResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListWholesaleInvoicesItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListWholesaleInvoicesResponseToJSON(value?: ListWholesaleInvoicesResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListWholesaleInvoicesItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
