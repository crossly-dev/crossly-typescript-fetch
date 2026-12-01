import { exists } from '../../runtime.ts';
import { ListBrandingDropBuyersItem, ListBrandingDropBuyersItemFromJSON, ListBrandingDropBuyersItemToJSON } from './ListBrandingDropBuyersItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListBrandingDropBuyersResponse {
	/** The rows. */
	data: Array<ListBrandingDropBuyersItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListBrandingDropBuyersResponseFromJSON(json: any): ListBrandingDropBuyersResponse {
	return ListBrandingDropBuyersResponseFromJSONTyped(json, false);
}
export function ListBrandingDropBuyersResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBrandingDropBuyersResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListBrandingDropBuyersItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListBrandingDropBuyersResponseToJSON(value?: ListBrandingDropBuyersResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListBrandingDropBuyersItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
