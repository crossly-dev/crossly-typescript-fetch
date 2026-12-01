import { exists } from '../../runtime.ts';
import { ListWorldSpaceWhatsOnItem, ListWorldSpaceWhatsOnItemFromJSON, ListWorldSpaceWhatsOnItemToJSON } from './ListWorldSpaceWhatsOnItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListWorldSpaceWhatsOnResponse {
	/** The rows. */
	data: Array<ListWorldSpaceWhatsOnItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListWorldSpaceWhatsOnResponseFromJSON(json: any): ListWorldSpaceWhatsOnResponse {
	return ListWorldSpaceWhatsOnResponseFromJSONTyped(json, false);
}
export function ListWorldSpaceWhatsOnResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldSpaceWhatsOnResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListWorldSpaceWhatsOnItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListWorldSpaceWhatsOnResponseToJSON(value?: ListWorldSpaceWhatsOnResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListWorldSpaceWhatsOnItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
