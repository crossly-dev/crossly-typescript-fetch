import { exists } from '../../runtime.ts';
import { ListOrderPickupReadyItem, ListOrderPickupReadyItemFromJSON, ListOrderPickupReadyItemToJSON } from './ListOrderPickupReadyItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListOrderPickupReadyResponse {
	/** The rows. */
	data: Array<ListOrderPickupReadyItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListOrderPickupReadyResponseFromJSON(json: any): ListOrderPickupReadyResponse {
	return ListOrderPickupReadyResponseFromJSONTyped(json, false);
}
export function ListOrderPickupReadyResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListOrderPickupReadyResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListOrderPickupReadyItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListOrderPickupReadyResponseToJSON(value?: ListOrderPickupReadyResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListOrderPickupReadyItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
