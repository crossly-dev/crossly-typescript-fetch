import { exists } from '../../runtime.ts';
import { ListPrintMailCredentialsItem, ListPrintMailCredentialsItemFromJSON, ListPrintMailCredentialsItemToJSON } from './ListPrintMailCredentialsItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListPrintMailCredentialsResponse {
	/** The rows. */
	data: Array<ListPrintMailCredentialsItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListPrintMailCredentialsResponseFromJSON(json: any): ListPrintMailCredentialsResponse {
	return ListPrintMailCredentialsResponseFromJSONTyped(json, false);
}
export function ListPrintMailCredentialsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListPrintMailCredentialsResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListPrintMailCredentialsItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListPrintMailCredentialsResponseToJSON(value?: ListPrintMailCredentialsResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListPrintMailCredentialsItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
