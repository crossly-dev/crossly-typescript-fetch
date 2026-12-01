import { exists } from '../../runtime.ts';
import { ListBuyerCasesItem, ListBuyerCasesItemFromJSON, ListBuyerCasesItemToJSON } from './ListBuyerCasesItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListBuyerCasesResponse {
	/** The rows. */
	data: Array<ListBuyerCasesItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListBuyerCasesResponseFromJSON(json: any): ListBuyerCasesResponse {
	return ListBuyerCasesResponseFromJSONTyped(json, false);
}
export function ListBuyerCasesResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerCasesResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListBuyerCasesItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListBuyerCasesResponseToJSON(value?: ListBuyerCasesResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListBuyerCasesItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
