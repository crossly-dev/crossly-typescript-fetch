import { exists, mapValues } from '../../runtime.ts';
import {
  ListWeb3DropsItem,
  ListWeb3DropsItemFromJSON,
  ListWeb3DropsItemFromJSONTyped,
  ListWeb3DropsItemToJSON,
} from './ListWeb3DropsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListWeb3DropsResponse {
  /**
   * The rows.
   */
  data: Array<ListWeb3DropsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListWeb3DropsResponseFromJSON(json: any): ListWeb3DropsResponse {
  return ListWeb3DropsResponseFromJSONTyped(json, false);
}

export function ListWeb3DropsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWeb3DropsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListWeb3DropsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListWeb3DropsResponseToJSON(value?: ListWeb3DropsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListWeb3DropsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

