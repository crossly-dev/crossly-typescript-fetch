import { exists, mapValues } from '../../runtime.ts';
import {
  ListCbxAdCreditLedgerItem,
  ListCbxAdCreditLedgerItemFromJSON,
  ListCbxAdCreditLedgerItemFromJSONTyped,
  ListCbxAdCreditLedgerItemToJSON,
} from './ListCbxAdCreditLedgerItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListCbxAdCreditLedgerResponse {
  /**
   * The rows.
   */
  data: Array<ListCbxAdCreditLedgerItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListCbxAdCreditLedgerResponseFromJSON(json: any): ListCbxAdCreditLedgerResponse {
  return ListCbxAdCreditLedgerResponseFromJSONTyped(json, false);
}

export function ListCbxAdCreditLedgerResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListCbxAdCreditLedgerResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListCbxAdCreditLedgerItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListCbxAdCreditLedgerResponseToJSON(value?: ListCbxAdCreditLedgerResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListCbxAdCreditLedgerItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

