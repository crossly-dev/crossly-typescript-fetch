import { exists } from '../../runtime.ts';
import { ListDiscountCodesItem, ListDiscountCodesItemFromJSON, ListDiscountCodesItemToJSON } from './ListDiscountCodesItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListDiscountCodesResponse {
	/** The rows. */
	data: Array<ListDiscountCodesItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListDiscountCodesResponseFromJSON(json: any): ListDiscountCodesResponse {
	return ListDiscountCodesResponseFromJSONTyped(json, false);
}
export function ListDiscountCodesResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListDiscountCodesResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListDiscountCodesItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListDiscountCodesResponseToJSON(value?: ListDiscountCodesResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListDiscountCodesItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
