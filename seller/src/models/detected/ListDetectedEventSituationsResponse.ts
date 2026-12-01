import { exists } from '../../runtime.ts';
import { ListDetectedEventSituationsItem, ListDetectedEventSituationsItemFromJSON, ListDetectedEventSituationsItemToJSON } from './ListDetectedEventSituationsItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListDetectedEventSituationsResponse {
	/** The rows. */
	data: Array<ListDetectedEventSituationsItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListDetectedEventSituationsResponseFromJSON(json: any): ListDetectedEventSituationsResponse {
	return ListDetectedEventSituationsResponseFromJSONTyped(json, false);
}
export function ListDetectedEventSituationsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListDetectedEventSituationsResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListDetectedEventSituationsItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListDetectedEventSituationsResponseToJSON(value?: ListDetectedEventSituationsResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListDetectedEventSituationsItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
