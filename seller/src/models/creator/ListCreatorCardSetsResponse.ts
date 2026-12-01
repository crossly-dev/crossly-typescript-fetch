import { exists } from '../../runtime.ts';
import { ListCreatorCardSetsItem, ListCreatorCardSetsItemFromJSON, ListCreatorCardSetsItemToJSON } from './ListCreatorCardSetsItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListCreatorCardSetsResponse {
	/** The rows. */
	data: Array<ListCreatorCardSetsItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListCreatorCardSetsResponseFromJSON(json: any): ListCreatorCardSetsResponse {
	return ListCreatorCardSetsResponseFromJSONTyped(json, false);
}
export function ListCreatorCardSetsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListCreatorCardSetsResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListCreatorCardSetsItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListCreatorCardSetsResponseToJSON(value?: ListCreatorCardSetsResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListCreatorCardSetsItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
