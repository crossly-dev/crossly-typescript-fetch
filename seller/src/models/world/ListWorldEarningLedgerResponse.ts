import { exists } from '../../runtime.ts';
import { ListWorldEarningLedgerItem, ListWorldEarningLedgerItemFromJSON, ListWorldEarningLedgerItemToJSON } from './ListWorldEarningLedgerItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListWorldEarningLedgerResponse {
	/** The rows. */
	data: Array<ListWorldEarningLedgerItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListWorldEarningLedgerResponseFromJSON(json: any): ListWorldEarningLedgerResponse {
	return ListWorldEarningLedgerResponseFromJSONTyped(json, false);
}
export function ListWorldEarningLedgerResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldEarningLedgerResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListWorldEarningLedgerItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListWorldEarningLedgerResponseToJSON(value?: ListWorldEarningLedgerResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListWorldEarningLedgerItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
