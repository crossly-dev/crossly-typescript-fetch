import { exists } from '../../runtime.ts';
import { ListStorefrontReviewsItem, ListStorefrontReviewsItemFromJSON, ListStorefrontReviewsItemToJSON } from './ListStorefrontReviewsItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListStorefrontReviewsResponse {
	/** The rows. */
	data: Array<ListStorefrontReviewsItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListStorefrontReviewsResponseFromJSON(json: any): ListStorefrontReviewsResponse {
	return ListStorefrontReviewsResponseFromJSONTyped(json, false);
}
export function ListStorefrontReviewsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListStorefrontReviewsResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListStorefrontReviewsItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListStorefrontReviewsResponseToJSON(value?: ListStorefrontReviewsResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListStorefrontReviewsItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
