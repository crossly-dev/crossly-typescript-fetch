import { exists } from '../../runtime.ts';
import { ListVaultMarketShareSeryAppraisalsItem, ListVaultMarketShareSeryAppraisalsItemFromJSON, ListVaultMarketShareSeryAppraisalsItemToJSON } from './ListVaultMarketShareSeryAppraisalsItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListVaultMarketShareSeryAppraisalsResponse {
	/** The rows. */
	data: Array<ListVaultMarketShareSeryAppraisalsItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListVaultMarketShareSeryAppraisalsResponseFromJSON(json: any): ListVaultMarketShareSeryAppraisalsResponse {
	return ListVaultMarketShareSeryAppraisalsResponseFromJSONTyped(json, false);
}
export function ListVaultMarketShareSeryAppraisalsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketShareSeryAppraisalsResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListVaultMarketShareSeryAppraisalsItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListVaultMarketShareSeryAppraisalsResponseToJSON(value?: ListVaultMarketShareSeryAppraisalsResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListVaultMarketShareSeryAppraisalsItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
