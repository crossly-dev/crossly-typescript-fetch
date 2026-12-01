import { exists } from '../../runtime.ts';
import { ListFundingApprovalsItem, ListFundingApprovalsItemFromJSON, ListFundingApprovalsItemToJSON } from './ListFundingApprovalsItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListFundingApprovalsResponse {
	/** The rows. */
	data: Array<ListFundingApprovalsItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListFundingApprovalsResponseFromJSON(json: any): ListFundingApprovalsResponse {
	return ListFundingApprovalsResponseFromJSONTyped(json, false);
}
export function ListFundingApprovalsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListFundingApprovalsResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListFundingApprovalsItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListFundingApprovalsResponseToJSON(value?: ListFundingApprovalsResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListFundingApprovalsItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
