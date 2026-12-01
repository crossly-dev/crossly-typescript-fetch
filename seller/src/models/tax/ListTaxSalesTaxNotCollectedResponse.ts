import { exists } from '../../runtime.ts';
import { ListTaxSalesTaxNotCollectedItem, ListTaxSalesTaxNotCollectedItemFromJSON, ListTaxSalesTaxNotCollectedItemToJSON } from './ListTaxSalesTaxNotCollectedItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListTaxSalesTaxNotCollectedResponse {
	/** The rows. */
	data: Array<ListTaxSalesTaxNotCollectedItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListTaxSalesTaxNotCollectedResponseFromJSON(json: any): ListTaxSalesTaxNotCollectedResponse {
	return ListTaxSalesTaxNotCollectedResponseFromJSONTyped(json, false);
}
export function ListTaxSalesTaxNotCollectedResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListTaxSalesTaxNotCollectedResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListTaxSalesTaxNotCollectedItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListTaxSalesTaxNotCollectedResponseToJSON(value?: ListTaxSalesTaxNotCollectedResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListTaxSalesTaxNotCollectedItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
