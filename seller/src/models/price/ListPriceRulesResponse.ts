import { exists } from '../../runtime.ts';
import { ListPriceRulesItem, ListPriceRulesItemFromJSON, ListPriceRulesItemToJSON } from './ListPriceRulesItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListPriceRulesResponse {
	/** The rows. */
	data: Array<ListPriceRulesItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListPriceRulesResponseFromJSON(json: any): ListPriceRulesResponse {
	return ListPriceRulesResponseFromJSONTyped(json, false);
}
export function ListPriceRulesResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListPriceRulesResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListPriceRulesItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListPriceRulesResponseToJSON(value?: ListPriceRulesResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListPriceRulesItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
