import { exists, mapValues } from '../../runtime.ts';
import {
  ListWorldCosmDesignsItem,
  ListWorldCosmDesignsItemFromJSON,
  ListWorldCosmDesignsItemFromJSONTyped,
  ListWorldCosmDesignsItemToJSON,
} from './ListWorldCosmDesignsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListWorldCosmDesignsResponse {
  /**
   * The rows.
   */
  data: Array<ListWorldCosmDesignsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListWorldCosmDesignsResponseFromJSON(json: any): ListWorldCosmDesignsResponse {
  return ListWorldCosmDesignsResponseFromJSONTyped(json, false);
}

export function ListWorldCosmDesignsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldCosmDesignsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListWorldCosmDesignsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListWorldCosmDesignsResponseToJSON(value?: ListWorldCosmDesignsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListWorldCosmDesignsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

