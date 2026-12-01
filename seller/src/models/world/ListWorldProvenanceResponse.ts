import { exists } from '../../runtime.ts';
import { ListWorldProvenanceItem, ListWorldProvenanceItemFromJSON, ListWorldProvenanceItemToJSON } from './ListWorldProvenanceItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListWorldProvenanceResponse {
	/** The rows. */
	data: Array<ListWorldProvenanceItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListWorldProvenanceResponseFromJSON(json: any): ListWorldProvenanceResponse {
	return ListWorldProvenanceResponseFromJSONTyped(json, false);
}
export function ListWorldProvenanceResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldProvenanceResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListWorldProvenanceItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListWorldProvenanceResponseToJSON(value?: ListWorldProvenanceResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListWorldProvenanceItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
