import { exists, mapValues } from '../../runtime.ts';
import {
  ListDaoProposalsItem,
  ListDaoProposalsItemFromJSON,
  ListDaoProposalsItemFromJSONTyped,
  ListDaoProposalsItemToJSON,
} from './ListDaoProposalsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListDaoProposalsResponse {
  /**
   * The rows.
   */
  data: Array<ListDaoProposalsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListDaoProposalsResponseFromJSON(json: any): ListDaoProposalsResponse {
  return ListDaoProposalsResponseFromJSONTyped(json, false);
}

export function ListDaoProposalsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListDaoProposalsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListDaoProposalsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListDaoProposalsResponseToJSON(value?: ListDaoProposalsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListDaoProposalsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

