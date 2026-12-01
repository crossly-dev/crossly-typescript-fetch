import { exists } from '../../runtime.ts';
import { ListDiscountHoldersItem, ListDiscountHoldersItemFromJSON, ListDiscountHoldersItemToJSON } from './ListDiscountHoldersItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListDiscountHoldersResponse {
	/** The rows. */
	data: Array<ListDiscountHoldersItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListDiscountHoldersResponseFromJSON(json: any): ListDiscountHoldersResponse {
	return ListDiscountHoldersResponseFromJSONTyped(json, false);
}
export function ListDiscountHoldersResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListDiscountHoldersResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListDiscountHoldersItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListDiscountHoldersResponseToJSON(value?: ListDiscountHoldersResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListDiscountHoldersItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
