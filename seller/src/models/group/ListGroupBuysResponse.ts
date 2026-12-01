import { exists } from '../../runtime.ts';
import { ListGroupBuysItem, ListGroupBuysItemFromJSON, ListGroupBuysItemToJSON } from './ListGroupBuysItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListGroupBuysResponse {
	/** The rows. */
	data: Array<ListGroupBuysItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListGroupBuysResponseFromJSON(json: any): ListGroupBuysResponse {
	return ListGroupBuysResponseFromJSONTyped(json, false);
}
export function ListGroupBuysResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListGroupBuysResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListGroupBuysItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListGroupBuysResponseToJSON(value?: ListGroupBuysResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListGroupBuysItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
