import { exists } from '../../runtime.ts';
import { ListIntegrationQuickbookTaxCodesItem, ListIntegrationQuickbookTaxCodesItemFromJSON, ListIntegrationQuickbookTaxCodesItemToJSON } from './ListIntegrationQuickbookTaxCodesItem.ts';
import { Pagination, PaginationFromJSON, PaginationToJSON } from '../common/Pagination.ts';
/** The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint. */
export interface ListIntegrationQuickbookTaxCodesResponse {
	/** The rows. */
	data: Array<ListIntegrationQuickbookTaxCodesItem>;
	pagination?: Pagination;
	/** Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. */
	meta?: { [key: string]: object; };
}
export function ListIntegrationQuickbookTaxCodesResponseFromJSON(json: any): ListIntegrationQuickbookTaxCodesResponse {
	return ListIntegrationQuickbookTaxCodesResponseFromJSONTyped(json, false);
}
export function ListIntegrationQuickbookTaxCodesResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListIntegrationQuickbookTaxCodesResponse {
	if (json == null) return json;
	return {
		'data': ((json['data'] as Array<any>).map(ListIntegrationQuickbookTaxCodesItemFromJSON)),
		'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
		'meta': json['meta'] ?? undefined,
	};
}
export function ListIntegrationQuickbookTaxCodesResponseToJSON(value?: ListIntegrationQuickbookTaxCodesResponse | null): any {
	if (value == null) return value;
	return {
		'data': ((value.data as Array<any>).map(ListIntegrationQuickbookTaxCodesItemToJSON)),
		'pagination': PaginationToJSON(value.pagination),
		'meta': value.meta,
	};
}
