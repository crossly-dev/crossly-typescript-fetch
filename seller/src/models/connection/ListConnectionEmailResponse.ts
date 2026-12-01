import { exists, mapValues } from '../../runtime.ts';
import {
  ListConnectionEmailItem,
  ListConnectionEmailItemFromJSON,
  ListConnectionEmailItemFromJSONTyped,
  ListConnectionEmailItemToJSON,
} from './ListConnectionEmailItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListConnectionEmailResponse {
  /**
   * The rows.
   */
  data: Array<ListConnectionEmailItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListConnectionEmailResponseFromJSON(json: any): ListConnectionEmailResponse {
  return ListConnectionEmailResponseFromJSONTyped(json, false);
}

export function ListConnectionEmailResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListConnectionEmailResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListConnectionEmailItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListConnectionEmailResponseToJSON(value?: ListConnectionEmailResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListConnectionEmailItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

