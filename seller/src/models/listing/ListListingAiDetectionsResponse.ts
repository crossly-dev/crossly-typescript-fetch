import { exists } from '../../runtime.ts';
import { ListListingAiDetectionsItem, ListListingAiDetectionsItemFromJSON, ListListingAiDetectionsItemToJSON } from './ListListingAiDetectionsItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListListingAiDetectionsResponse {
	/** The rows. */
	data: Array<ListListingAiDetectionsItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListListingAiDetectionsResponseFromJSON(json: any): ListListingAiDetectionsResponse {
	return ListListingAiDetectionsResponseFromJSONTyped(json, false);
}
export function ListListingAiDetectionsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListListingAiDetectionsResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListListingAiDetectionsItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListListingAiDetectionsResponseToJSON(value?: ListListingAiDetectionsResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListListingAiDetectionsItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
