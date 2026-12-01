import { exists, mapValues } from '../../runtime.ts';
import {
  ListConnectionEmailEmailsItem,
  ListConnectionEmailEmailsItemFromJSON,
  ListConnectionEmailEmailsItemFromJSONTyped,
  ListConnectionEmailEmailsItemToJSON,
} from './ListConnectionEmailEmailsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListConnectionEmailEmailsResponse {
  /**
   * The rows.
   */
  data: Array<ListConnectionEmailEmailsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListConnectionEmailEmailsResponseFromJSON(json: any): ListConnectionEmailEmailsResponse {
  return ListConnectionEmailEmailsResponseFromJSONTyped(json, false);
}

export function ListConnectionEmailEmailsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListConnectionEmailEmailsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListConnectionEmailEmailsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListConnectionEmailEmailsResponseToJSON(value?: ListConnectionEmailEmailsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListConnectionEmailEmailsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

