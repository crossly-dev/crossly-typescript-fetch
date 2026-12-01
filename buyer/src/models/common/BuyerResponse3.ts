import { exists, mapValues } from '../../runtime.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from './Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface BuyerResponse3 {
  /**
   * The rows.
   */
  data: Array<{ [key: string]: any; }>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function BuyerResponse3FromJSON(json: any): BuyerResponse3 {
  return BuyerResponse3FromJSONTyped(json, false);
}

export function BuyerResponse3FromJSONTyped(json: any, ignoreDiscriminator: boolean): BuyerResponse3 {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': json['data'],
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function BuyerResponse3ToJSON(value?: BuyerResponse3 | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': value.data,
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

