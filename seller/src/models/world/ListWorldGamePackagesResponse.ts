import { exists, mapValues } from '../../runtime.ts';
import {
  ListWorldGamePackagesItem,
  ListWorldGamePackagesItemFromJSON,
  ListWorldGamePackagesItemFromJSONTyped,
  ListWorldGamePackagesItemToJSON,
} from './ListWorldGamePackagesItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListWorldGamePackagesResponse {
  /**
   * The rows.
   */
  data: Array<ListWorldGamePackagesItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListWorldGamePackagesResponseFromJSON(json: any): ListWorldGamePackagesResponse {
  return ListWorldGamePackagesResponseFromJSONTyped(json, false);
}

export function ListWorldGamePackagesResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldGamePackagesResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListWorldGamePackagesItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListWorldGamePackagesResponseToJSON(value?: ListWorldGamePackagesResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListWorldGamePackagesItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

