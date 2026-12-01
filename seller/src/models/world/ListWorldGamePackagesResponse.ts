import { exists } from '../../runtime.ts';
import { ListWorldGamePackagesItem, ListWorldGamePackagesItemFromJSON, ListWorldGamePackagesItemToJSON } from './ListWorldGamePackagesItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListWorldGamePackagesResponse {
	/** The rows. */
	data: Array<ListWorldGamePackagesItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListWorldGamePackagesResponseFromJSON(json: any): ListWorldGamePackagesResponse {
	return ListWorldGamePackagesResponseFromJSONTyped(json, false);
}
export function ListWorldGamePackagesResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldGamePackagesResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListWorldGamePackagesItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListWorldGamePackagesResponseToJSON(value?: ListWorldGamePackagesResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListWorldGamePackagesItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
