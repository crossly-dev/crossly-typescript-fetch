import { exists } from '../../runtime.ts';
import { ListTeamMembersItem, ListTeamMembersItemFromJSON, ListTeamMembersItemToJSON } from './ListTeamMembersItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListTeamMembersResponse {
	/** The rows. */
	data: Array<ListTeamMembersItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListTeamMembersResponseFromJSON(json: any): ListTeamMembersResponse {
	return ListTeamMembersResponseFromJSONTyped(json, false);
}
export function ListTeamMembersResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListTeamMembersResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListTeamMembersItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListTeamMembersResponseToJSON(value?: ListTeamMembersResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListTeamMembersItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
