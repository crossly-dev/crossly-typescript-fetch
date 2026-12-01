import { exists } from '../../runtime.ts';
import { ListWorldAvatarWearablesItem, ListWorldAvatarWearablesItemFromJSON, ListWorldAvatarWearablesItemToJSON } from './ListWorldAvatarWearablesItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListWorldAvatarWearablesResponse {
	/** The rows. */
	data: Array<ListWorldAvatarWearablesItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListWorldAvatarWearablesResponseFromJSON(json: any): ListWorldAvatarWearablesResponse {
	return ListWorldAvatarWearablesResponseFromJSONTyped(json, false);
}
export function ListWorldAvatarWearablesResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldAvatarWearablesResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListWorldAvatarWearablesItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListWorldAvatarWearablesResponseToJSON(value?: ListWorldAvatarWearablesResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListWorldAvatarWearablesItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
