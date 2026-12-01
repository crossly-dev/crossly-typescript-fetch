import { exists } from '../../runtime.ts';
import { ListSpatialAuctionRoomsItem, ListSpatialAuctionRoomsItemFromJSON, ListSpatialAuctionRoomsItemToJSON } from './ListSpatialAuctionRoomsItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListSpatialAuctionRoomsResponse {
	/** The rows. */
	data: Array<ListSpatialAuctionRoomsItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListSpatialAuctionRoomsResponseFromJSON(json: any): ListSpatialAuctionRoomsResponse {
	return ListSpatialAuctionRoomsResponseFromJSONTyped(json, false);
}
export function ListSpatialAuctionRoomsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListSpatialAuctionRoomsResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListSpatialAuctionRoomsItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListSpatialAuctionRoomsResponseToJSON(value?: ListSpatialAuctionRoomsResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListSpatialAuctionRoomsItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
