import { exists } from '../../runtime.ts';
import { ListWeb3CreatorCollectionsItem, ListWeb3CreatorCollectionsItemFromJSON, ListWeb3CreatorCollectionsItemToJSON } from './ListWeb3CreatorCollectionsItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListWeb3CreatorCollectionsResponse {
	/** The rows. */
	data: Array<ListWeb3CreatorCollectionsItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListWeb3CreatorCollectionsResponseFromJSON(json: any): ListWeb3CreatorCollectionsResponse {
	return ListWeb3CreatorCollectionsResponseFromJSONTyped(json, false);
}
export function ListWeb3CreatorCollectionsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWeb3CreatorCollectionsResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListWeb3CreatorCollectionsItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListWeb3CreatorCollectionsResponseToJSON(value?: ListWeb3CreatorCollectionsResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListWeb3CreatorCollectionsItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
