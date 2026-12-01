import { exists } from '../../runtime.ts';
import { ListWorldGameRewardsItem, ListWorldGameRewardsItemFromJSON, ListWorldGameRewardsItemToJSON } from './ListWorldGameRewardsItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListWorldGameRewardsResponse {
	/** The rows. */
	data: Array<ListWorldGameRewardsItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListWorldGameRewardsResponseFromJSON(json: any): ListWorldGameRewardsResponse {
	return ListWorldGameRewardsResponseFromJSONTyped(json, false);
}
export function ListWorldGameRewardsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldGameRewardsResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListWorldGameRewardsItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListWorldGameRewardsResponseToJSON(value?: ListWorldGameRewardsResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListWorldGameRewardsItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
