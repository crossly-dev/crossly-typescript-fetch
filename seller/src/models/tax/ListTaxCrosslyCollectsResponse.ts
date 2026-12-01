import { exists } from '../../runtime.ts';
import { ListTaxCrosslyCollectsItem, ListTaxCrosslyCollectsItemFromJSON, ListTaxCrosslyCollectsItemToJSON } from './ListTaxCrosslyCollectsItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListTaxCrosslyCollectsResponse {
	/** The rows. */
	data: Array<ListTaxCrosslyCollectsItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListTaxCrosslyCollectsResponseFromJSON(json: any): ListTaxCrosslyCollectsResponse {
	return ListTaxCrosslyCollectsResponseFromJSONTyped(json, false);
}
export function ListTaxCrosslyCollectsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListTaxCrosslyCollectsResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListTaxCrosslyCollectsItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListTaxCrosslyCollectsResponseToJSON(value?: ListTaxCrosslyCollectsResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListTaxCrosslyCollectsItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
