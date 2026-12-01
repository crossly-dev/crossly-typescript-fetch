import { exists, mapValues } from '../../runtime.ts';
import {
  ListWorldConventionsItem,
  ListWorldConventionsItemFromJSON,
  ListWorldConventionsItemFromJSONTyped,
  ListWorldConventionsItemToJSON,
} from './ListWorldConventionsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListWorldConventionsResponse {
  /**
   * The rows.
   */
  data: Array<ListWorldConventionsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListWorldConventionsResponseFromJSON(json: any): ListWorldConventionsResponse {
  return ListWorldConventionsResponseFromJSONTyped(json, false);
}

export function ListWorldConventionsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldConventionsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListWorldConventionsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListWorldConventionsResponseToJSON(value?: ListWorldConventionsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListWorldConventionsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

