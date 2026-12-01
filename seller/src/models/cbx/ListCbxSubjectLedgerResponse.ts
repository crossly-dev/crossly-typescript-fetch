import { exists, mapValues } from '../../runtime.ts';
import {
  ListCbxSubjectLedgerItem,
  ListCbxSubjectLedgerItemFromJSON,
  ListCbxSubjectLedgerItemFromJSONTyped,
  ListCbxSubjectLedgerItemToJSON,
} from './ListCbxSubjectLedgerItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListCbxSubjectLedgerResponse {
  /**
   * The rows.
   */
  data: Array<ListCbxSubjectLedgerItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListCbxSubjectLedgerResponseFromJSON(json: any): ListCbxSubjectLedgerResponse {
  return ListCbxSubjectLedgerResponseFromJSONTyped(json, false);
}

export function ListCbxSubjectLedgerResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListCbxSubjectLedgerResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListCbxSubjectLedgerItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListCbxSubjectLedgerResponseToJSON(value?: ListCbxSubjectLedgerResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListCbxSubjectLedgerItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

