import { exists, mapValues } from '../../runtime.ts';
import {
  ListCosmGoalsItem,
  ListCosmGoalsItemFromJSON,
  ListCosmGoalsItemFromJSONTyped,
  ListCosmGoalsItemToJSON,
} from './ListCosmGoalsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListCosmGoalsResponse {
  /**
   * The rows.
   */
  data: Array<ListCosmGoalsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListCosmGoalsResponseFromJSON(json: any): ListCosmGoalsResponse {
  return ListCosmGoalsResponseFromJSONTyped(json, false);
}

export function ListCosmGoalsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListCosmGoalsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListCosmGoalsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListCosmGoalsResponseToJSON(value?: ListCosmGoalsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListCosmGoalsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

