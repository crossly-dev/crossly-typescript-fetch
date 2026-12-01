import { exists } from '../../runtime.ts';
import { ListWorldPlaceRadarItem, ListWorldPlaceRadarItemFromJSON, ListWorldPlaceRadarItemToJSON } from './ListWorldPlaceRadarItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListWorldPlaceRadarResponse {
	/** The rows. */
	data: Array<ListWorldPlaceRadarItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListWorldPlaceRadarResponseFromJSON(json: any): ListWorldPlaceRadarResponse {
	return ListWorldPlaceRadarResponseFromJSONTyped(json, false);
}
export function ListWorldPlaceRadarResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldPlaceRadarResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListWorldPlaceRadarItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListWorldPlaceRadarResponseToJSON(value?: ListWorldPlaceRadarResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListWorldPlaceRadarItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
