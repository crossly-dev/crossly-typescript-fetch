import { exists } from '../../runtime.ts';
import { ListListingProposalsItem, ListListingProposalsItemFromJSON, ListListingProposalsItemToJSON } from './ListListingProposalsItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListListingProposalsResponse {
	/** The rows. */
	data: Array<ListListingProposalsItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListListingProposalsResponseFromJSON(json: any): ListListingProposalsResponse {
	return ListListingProposalsResponseFromJSONTyped(json, false);
}
export function ListListingProposalsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListListingProposalsResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListListingProposalsItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListListingProposalsResponseToJSON(value?: ListListingProposalsResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListListingProposalsItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
