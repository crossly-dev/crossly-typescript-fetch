import { exists } from '../../runtime.ts';
import { ListConnectedAppsItem, ListConnectedAppsItemFromJSON, ListConnectedAppsItemToJSON } from './ListConnectedAppsItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from './Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListConnectedAppsResponse {
	/** The rows. */
	data: Array<ListConnectedAppsItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListConnectedAppsResponseFromJSON(json: any): ListConnectedAppsResponse {
	return ListConnectedAppsResponseFromJSONTyped(json, false);
}
export function ListConnectedAppsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListConnectedAppsResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListConnectedAppsItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListConnectedAppsResponseToJSON(value?: ListConnectedAppsResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListConnectedAppsItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
