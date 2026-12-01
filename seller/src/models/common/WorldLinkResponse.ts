import { exists } from '../../runtime.ts';
import { GetWorldLinkSellerItem, GetWorldLinkSellerItemFromJSON, GetWorldLinkSellerItemToJSON } from '../world/GetWorldLinkSellerItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from './Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface WorldLinkResponse {
	/** The rows. */
	data: Array<GetWorldLinkSellerItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function WorldLinkResponseFromJSON(json: any): WorldLinkResponse {
	return WorldLinkResponseFromJSONTyped(json, false);
}
export function WorldLinkResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): WorldLinkResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(GetWorldLinkSellerItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function WorldLinkResponseToJSON(value?: WorldLinkResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(GetWorldLinkSellerItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
