import { exists, mapValues } from '../../runtime.ts';
import {
  ListWorldBestDressedItem,
  ListWorldBestDressedItemFromJSON,
  ListWorldBestDressedItemFromJSONTyped,
  ListWorldBestDressedItemToJSON,
} from './ListWorldBestDressedItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListWorldBestDressedResponse {
  /**
   * The rows.
   */
  data: Array<ListWorldBestDressedItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListWorldBestDressedResponseFromJSON(json: any): ListWorldBestDressedResponse {
  return ListWorldBestDressedResponseFromJSONTyped(json, false);
}

export function ListWorldBestDressedResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldBestDressedResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListWorldBestDressedItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListWorldBestDressedResponseToJSON(value?: ListWorldBestDressedResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListWorldBestDressedItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

