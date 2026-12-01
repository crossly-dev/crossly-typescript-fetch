import { exists } from '../../runtime.ts';
import { ListBuyerMonitorsItem, ListBuyerMonitorsItemFromJSON, ListBuyerMonitorsItemToJSON } from './ListBuyerMonitorsItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListBuyerMonitorsResponse {
	/** The rows. */
	data: Array<ListBuyerMonitorsItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListBuyerMonitorsResponseFromJSON(json: any): ListBuyerMonitorsResponse {
	return ListBuyerMonitorsResponseFromJSONTyped(json, false);
}
export function ListBuyerMonitorsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerMonitorsResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListBuyerMonitorsItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListBuyerMonitorsResponseToJSON(value?: ListBuyerMonitorsResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListBuyerMonitorsItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
