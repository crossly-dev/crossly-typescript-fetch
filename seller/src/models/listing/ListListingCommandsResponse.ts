import { exists } from '../../runtime.ts';
import { ListListingCommandsItem, ListListingCommandsItemFromJSON, ListListingCommandsItemToJSON } from './ListListingCommandsItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListListingCommandsResponse {
	/** The rows. */
	data: Array<ListListingCommandsItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListListingCommandsResponseFromJSON(json: any): ListListingCommandsResponse {
	return ListListingCommandsResponseFromJSONTyped(json, false);
}
export function ListListingCommandsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListListingCommandsResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListListingCommandsItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListListingCommandsResponseToJSON(value?: ListListingCommandsResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListListingCommandsItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
