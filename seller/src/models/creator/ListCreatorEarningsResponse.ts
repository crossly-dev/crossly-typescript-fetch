import { exists } from '../../runtime.ts';
import { ListCreatorEarningsItem, ListCreatorEarningsItemFromJSON, ListCreatorEarningsItemToJSON } from './ListCreatorEarningsItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListCreatorEarningsResponse {
	/** The rows. */
	data: Array<ListCreatorEarningsItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListCreatorEarningsResponseFromJSON(json: any): ListCreatorEarningsResponse {
	return ListCreatorEarningsResponseFromJSONTyped(json, false);
}
export function ListCreatorEarningsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListCreatorEarningsResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListCreatorEarningsItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListCreatorEarningsResponseToJSON(value?: ListCreatorEarningsResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListCreatorEarningsItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
