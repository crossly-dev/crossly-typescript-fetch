import { exists } from '../../runtime.ts';
import { ListLoyaltyAirdropsItem, ListLoyaltyAirdropsItemFromJSON, ListLoyaltyAirdropsItemToJSON } from './ListLoyaltyAirdropsItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListLoyaltyAirdropsResponse {
	/** The rows. */
	data: Array<ListLoyaltyAirdropsItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListLoyaltyAirdropsResponseFromJSON(json: any): ListLoyaltyAirdropsResponse {
	return ListLoyaltyAirdropsResponseFromJSONTyped(json, false);
}
export function ListLoyaltyAirdropsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListLoyaltyAirdropsResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListLoyaltyAirdropsItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListLoyaltyAirdropsResponseToJSON(value?: ListLoyaltyAirdropsResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListLoyaltyAirdropsItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
