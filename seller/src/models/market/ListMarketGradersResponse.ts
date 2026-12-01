import { exists } from '../../runtime.ts';
import { ListMarketGradersItem, ListMarketGradersItemFromJSON, ListMarketGradersItemToJSON } from './ListMarketGradersItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListMarketGradersResponse {
	/** The rows. */
	data: Array<ListMarketGradersItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListMarketGradersResponseFromJSON(json: any): ListMarketGradersResponse {
	return ListMarketGradersResponseFromJSONTyped(json, false);
}
export function ListMarketGradersResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListMarketGradersResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListMarketGradersItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListMarketGradersResponseToJSON(value?: ListMarketGradersResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListMarketGradersItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
