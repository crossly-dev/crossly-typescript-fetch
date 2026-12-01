import { exists } from '../../runtime.ts';
import { ListGameCouponsItem, ListGameCouponsItemFromJSON, ListGameCouponsItemToJSON } from './ListGameCouponsItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListGameCouponsResponse {
	/** The rows. */
	data: Array<ListGameCouponsItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListGameCouponsResponseFromJSON(json: any): ListGameCouponsResponse {
	return ListGameCouponsResponseFromJSONTyped(json, false);
}
export function ListGameCouponsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListGameCouponsResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListGameCouponsItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListGameCouponsResponseToJSON(value?: ListGameCouponsResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListGameCouponsItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
