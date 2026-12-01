import { exists, mapValues } from '../../runtime.ts';
import {
  ListWorldPackagesItem,
  ListWorldPackagesItemFromJSON,
  ListWorldPackagesItemFromJSONTyped,
  ListWorldPackagesItemToJSON,
} from './ListWorldPackagesItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListWorldPackagesResponse {
  /**
   * The rows.
   */
  data: Array<ListWorldPackagesItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListWorldPackagesResponseFromJSON(json: any): ListWorldPackagesResponse {
  return ListWorldPackagesResponseFromJSONTyped(json, false);
}

export function ListWorldPackagesResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldPackagesResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListWorldPackagesItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListWorldPackagesResponseToJSON(value?: ListWorldPackagesResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListWorldPackagesItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

