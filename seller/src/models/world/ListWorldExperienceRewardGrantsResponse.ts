import { exists } from '../../runtime.ts';
import { ListWorldExperienceRewardGrantsItem, ListWorldExperienceRewardGrantsItemFromJSON, ListWorldExperienceRewardGrantsItemToJSON } from './ListWorldExperienceRewardGrantsItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListWorldExperienceRewardGrantsResponse {
	/** The rows. */
	data: Array<ListWorldExperienceRewardGrantsItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListWorldExperienceRewardGrantsResponseFromJSON(json: any): ListWorldExperienceRewardGrantsResponse {
	return ListWorldExperienceRewardGrantsResponseFromJSONTyped(json, false);
}
export function ListWorldExperienceRewardGrantsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldExperienceRewardGrantsResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListWorldExperienceRewardGrantsItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListWorldExperienceRewardGrantsResponseToJSON(value?: ListWorldExperienceRewardGrantsResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListWorldExperienceRewardGrantsItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
