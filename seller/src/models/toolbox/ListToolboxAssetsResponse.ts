import { exists, mapValues } from '../../runtime.ts';
import {
  ListToolboxAssetsItem,
  ListToolboxAssetsItemFromJSON,
  ListToolboxAssetsItemFromJSONTyped,
  ListToolboxAssetsItemToJSON,
} from './ListToolboxAssetsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListToolboxAssetsResponse {
  /**
   * The rows.
   */
  data: Array<ListToolboxAssetsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListToolboxAssetsResponseFromJSON(json: any): ListToolboxAssetsResponse {
  return ListToolboxAssetsResponseFromJSONTyped(json, false);
}

export function ListToolboxAssetsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListToolboxAssetsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListToolboxAssetsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListToolboxAssetsResponseToJSON(value?: ListToolboxAssetsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListToolboxAssetsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

