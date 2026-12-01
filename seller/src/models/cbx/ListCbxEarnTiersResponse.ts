import { exists } from '../../runtime.ts';
import { ListCbxEarnTiersItem, ListCbxEarnTiersItemFromJSON, ListCbxEarnTiersItemToJSON } from './ListCbxEarnTiersItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListCbxEarnTiersResponse {
	/** The rows. */
	data: Array<ListCbxEarnTiersItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListCbxEarnTiersResponseFromJSON(json: any): ListCbxEarnTiersResponse {
	return ListCbxEarnTiersResponseFromJSONTyped(json, false);
}
export function ListCbxEarnTiersResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListCbxEarnTiersResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListCbxEarnTiersItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListCbxEarnTiersResponseToJSON(value?: ListCbxEarnTiersResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListCbxEarnTiersItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
