import { exists } from '../../runtime.ts';
import { ListMarketplaceAdRulesItem, ListMarketplaceAdRulesItemFromJSON, ListMarketplaceAdRulesItemToJSON } from './ListMarketplaceAdRulesItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListMarketplaceAdRulesResponse {
	/** The rows. */
	data: Array<ListMarketplaceAdRulesItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListMarketplaceAdRulesResponseFromJSON(json: any): ListMarketplaceAdRulesResponse {
	return ListMarketplaceAdRulesResponseFromJSONTyped(json, false);
}
export function ListMarketplaceAdRulesResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListMarketplaceAdRulesResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListMarketplaceAdRulesItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListMarketplaceAdRulesResponseToJSON(value?: ListMarketplaceAdRulesResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListMarketplaceAdRulesItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
