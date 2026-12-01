import { exists } from '../../runtime.ts';
import { ListCosmPegsItem, ListCosmPegsItemFromJSON, ListCosmPegsItemToJSON } from './ListCosmPegsItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListCosmPegsResponse {
	/** The rows. */
	data: Array<ListCosmPegsItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListCosmPegsResponseFromJSON(json: any): ListCosmPegsResponse {
	return ListCosmPegsResponseFromJSONTyped(json, false);
}
export function ListCosmPegsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListCosmPegsResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListCosmPegsItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListCosmPegsResponseToJSON(value?: ListCosmPegsResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListCosmPegsItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
