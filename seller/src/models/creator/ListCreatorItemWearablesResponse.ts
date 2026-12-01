import { exists, mapValues } from '../../runtime.ts';
import {
  ListCreatorItemWearablesItem,
  ListCreatorItemWearablesItemFromJSON,
  ListCreatorItemWearablesItemFromJSONTyped,
  ListCreatorItemWearablesItemToJSON,
} from './ListCreatorItemWearablesItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListCreatorItemWearablesResponse {
  /**
   * The rows.
   */
  data: Array<ListCreatorItemWearablesItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListCreatorItemWearablesResponseFromJSON(json: any): ListCreatorItemWearablesResponse {
  return ListCreatorItemWearablesResponseFromJSONTyped(json, false);
}

export function ListCreatorItemWearablesResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListCreatorItemWearablesResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListCreatorItemWearablesItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListCreatorItemWearablesResponseToJSON(value?: ListCreatorItemWearablesResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListCreatorItemWearablesItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

