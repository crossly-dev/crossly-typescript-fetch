import { exists } from '../../runtime.ts';
import { ListOfferRulesItem, ListOfferRulesItemFromJSON, ListOfferRulesItemToJSON } from './ListOfferRulesItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListOfferRulesResponse {
	/** The rows. */
	data: Array<ListOfferRulesItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListOfferRulesResponseFromJSON(json: any): ListOfferRulesResponse {
	return ListOfferRulesResponseFromJSONTyped(json, false);
}
export function ListOfferRulesResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListOfferRulesResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListOfferRulesItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListOfferRulesResponseToJSON(value?: ListOfferRulesResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListOfferRulesItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
