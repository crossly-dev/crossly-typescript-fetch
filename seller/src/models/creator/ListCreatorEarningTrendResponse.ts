import { exists } from '../../runtime.ts';
import { ListCreatorEarningTrendItem, ListCreatorEarningTrendItemFromJSON, ListCreatorEarningTrendItemToJSON } from './ListCreatorEarningTrendItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListCreatorEarningTrendResponse {
	/** The rows. */
	data: Array<ListCreatorEarningTrendItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListCreatorEarningTrendResponseFromJSON(json: any): ListCreatorEarningTrendResponse {
	return ListCreatorEarningTrendResponseFromJSONTyped(json, false);
}
export function ListCreatorEarningTrendResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListCreatorEarningTrendResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListCreatorEarningTrendItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListCreatorEarningTrendResponseToJSON(value?: ListCreatorEarningTrendResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListCreatorEarningTrendItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
