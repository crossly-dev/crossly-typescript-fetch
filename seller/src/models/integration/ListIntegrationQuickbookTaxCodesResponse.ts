import { exists, mapValues } from '../../runtime.ts';
import {
  ListIntegrationQuickbookTaxCodesItem,
  ListIntegrationQuickbookTaxCodesItemFromJSON,
  ListIntegrationQuickbookTaxCodesItemFromJSONTyped,
  ListIntegrationQuickbookTaxCodesItemToJSON,
} from './ListIntegrationQuickbookTaxCodesItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListIntegrationQuickbookTaxCodesResponse {
  /**
   * The rows.
   */
  data: Array<ListIntegrationQuickbookTaxCodesItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListIntegrationQuickbookTaxCodesResponseFromJSON(json: any): ListIntegrationQuickbookTaxCodesResponse {
  return ListIntegrationQuickbookTaxCodesResponseFromJSONTyped(json, false);
}

export function ListIntegrationQuickbookTaxCodesResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListIntegrationQuickbookTaxCodesResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListIntegrationQuickbookTaxCodesItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListIntegrationQuickbookTaxCodesResponseToJSON(value?: ListIntegrationQuickbookTaxCodesResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListIntegrationQuickbookTaxCodesItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

