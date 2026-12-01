import { exists, mapValues } from '../../runtime.ts';
import {
  ListScanModelsItem,
  ListScanModelsItemFromJSON,
  ListScanModelsItemFromJSONTyped,
  ListScanModelsItemToJSON,
} from './ListScanModelsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from './Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListScanModelsResponse {
  /**
   * The rows.
   */
  data: Array<ListScanModelsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListScanModelsResponseFromJSON(json: any): ListScanModelsResponse {
  return ListScanModelsResponseFromJSONTyped(json, false);
}

export function ListScanModelsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListScanModelsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListScanModelsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListScanModelsResponseToJSON(value?: ListScanModelsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListScanModelsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

