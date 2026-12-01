import { exists } from '../../runtime.ts';
import { ListSpatialAuctionRoomLotsItem, ListSpatialAuctionRoomLotsItemFromJSON, ListSpatialAuctionRoomLotsItemToJSON } from './ListSpatialAuctionRoomLotsItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListSpatialAuctionRoomLotsResponse {
	/** The rows. */
	data: Array<ListSpatialAuctionRoomLotsItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListSpatialAuctionRoomLotsResponseFromJSON(json: any): ListSpatialAuctionRoomLotsResponse {
	return ListSpatialAuctionRoomLotsResponseFromJSONTyped(json, false);
}
export function ListSpatialAuctionRoomLotsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListSpatialAuctionRoomLotsResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListSpatialAuctionRoomLotsItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListSpatialAuctionRoomLotsResponseToJSON(value?: ListSpatialAuctionRoomLotsResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListSpatialAuctionRoomLotsItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
