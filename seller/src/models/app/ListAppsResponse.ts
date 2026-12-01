import { exists } from '../../runtime.ts';
import { ListAppsItem, ListAppsItemFromJSON, ListAppsItemToJSON } from './ListAppsItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListAppsResponse {
	/** The rows. */
	data: Array<ListAppsItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListAppsResponseFromJSON(json: any): ListAppsResponse {
	return ListAppsResponseFromJSONTyped(json, false);
}
export function ListAppsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListAppsResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListAppsItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListAppsResponseToJSON(value?: ListAppsResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListAppsItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
