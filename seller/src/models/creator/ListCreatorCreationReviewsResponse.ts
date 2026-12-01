import { exists } from '../../runtime.ts';
import { ListCreatorCreationReviewsItem, ListCreatorCreationReviewsItemFromJSON, ListCreatorCreationReviewsItemToJSON } from './ListCreatorCreationReviewsItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListCreatorCreationReviewsResponse {
	/** The rows. */
	data: Array<ListCreatorCreationReviewsItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListCreatorCreationReviewsResponseFromJSON(json: any): ListCreatorCreationReviewsResponse {
	return ListCreatorCreationReviewsResponseFromJSONTyped(json, false);
}
export function ListCreatorCreationReviewsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListCreatorCreationReviewsResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListCreatorCreationReviewsItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListCreatorCreationReviewsResponseToJSON(value?: ListCreatorCreationReviewsResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListCreatorCreationReviewsItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
