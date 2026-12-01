import { exists } from '../../runtime.ts';
import { ListBillingInvoicesItem, ListBillingInvoicesItemFromJSON, ListBillingInvoicesItemToJSON } from './ListBillingInvoicesItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListBillingInvoicesResponse {
	/** The rows. */
	data: Array<ListBillingInvoicesItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListBillingInvoicesResponseFromJSON(json: any): ListBillingInvoicesResponse {
	return ListBillingInvoicesResponseFromJSONTyped(json, false);
}
export function ListBillingInvoicesResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBillingInvoicesResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListBillingInvoicesItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListBillingInvoicesResponseToJSON(value?: ListBillingInvoicesResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListBillingInvoicesItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
