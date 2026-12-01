import { exists } from '../../runtime.ts';
import { ListTaxonomySuggestItem, ListTaxonomySuggestItemFromJSON, ListTaxonomySuggestItemToJSON } from './ListTaxonomySuggestItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListTaxonomySuggestResponse {
	/** The rows. */
	data: Array<ListTaxonomySuggestItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListTaxonomySuggestResponseFromJSON(json: any): ListTaxonomySuggestResponse {
	return ListTaxonomySuggestResponseFromJSONTyped(json, false);
}
export function ListTaxonomySuggestResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListTaxonomySuggestResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListTaxonomySuggestItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListTaxonomySuggestResponseToJSON(value?: ListTaxonomySuggestResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListTaxonomySuggestItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
