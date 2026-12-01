import { exists } from '../../runtime.ts';
import { ListWorldGamePackageReceiptsItem, ListWorldGamePackageReceiptsItemFromJSON, ListWorldGamePackageReceiptsItemToJSON } from './ListWorldGamePackageReceiptsItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListWorldGamePackageReceiptsResponse {
	/** The rows. */
	data: Array<ListWorldGamePackageReceiptsItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListWorldGamePackageReceiptsResponseFromJSON(json: any): ListWorldGamePackageReceiptsResponse {
	return ListWorldGamePackageReceiptsResponseFromJSONTyped(json, false);
}
export function ListWorldGamePackageReceiptsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldGamePackageReceiptsResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListWorldGamePackageReceiptsItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListWorldGamePackageReceiptsResponseToJSON(value?: ListWorldGamePackageReceiptsResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListWorldGamePackageReceiptsItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
