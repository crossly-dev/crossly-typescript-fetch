import { exists } from '../../runtime.ts';
import { ListPassportPrintTargetsItem, ListPassportPrintTargetsItemFromJSON, ListPassportPrintTargetsItemToJSON } from './ListPassportPrintTargetsItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListPassportPrintTargetsResponse {
	/** The rows. */
	data: Array<ListPassportPrintTargetsItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListPassportPrintTargetsResponseFromJSON(json: any): ListPassportPrintTargetsResponse {
	return ListPassportPrintTargetsResponseFromJSONTyped(json, false);
}
export function ListPassportPrintTargetsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListPassportPrintTargetsResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListPassportPrintTargetsItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListPassportPrintTargetsResponseToJSON(value?: ListPassportPrintTargetsResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListPassportPrintTargetsItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
