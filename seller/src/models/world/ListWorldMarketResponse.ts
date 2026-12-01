import { exists } from '../../runtime.ts';
import { ListWorldMarketItem, ListWorldMarketItemFromJSON, ListWorldMarketItemToJSON } from './ListWorldMarketItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListWorldMarketResponse {
	/** The rows. */
	data: Array<ListWorldMarketItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListWorldMarketResponseFromJSON(json: any): ListWorldMarketResponse {
	return ListWorldMarketResponseFromJSONTyped(json, false);
}
export function ListWorldMarketResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldMarketResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListWorldMarketItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListWorldMarketResponseToJSON(value?: ListWorldMarketResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListWorldMarketItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
