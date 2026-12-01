import { exists } from '../../runtime.ts';
import { ListSponsoredAdBoostsItem, ListSponsoredAdBoostsItemFromJSON, ListSponsoredAdBoostsItemToJSON } from './ListSponsoredAdBoostsItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListSponsoredAdBoostsResponse {
	/** The rows. */
	data: Array<ListSponsoredAdBoostsItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListSponsoredAdBoostsResponseFromJSON(json: any): ListSponsoredAdBoostsResponse {
	return ListSponsoredAdBoostsResponseFromJSONTyped(json, false);
}
export function ListSponsoredAdBoostsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListSponsoredAdBoostsResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListSponsoredAdBoostsItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListSponsoredAdBoostsResponseToJSON(value?: ListSponsoredAdBoostsResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListSponsoredAdBoostsItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
