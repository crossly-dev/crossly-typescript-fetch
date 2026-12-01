import { exists, mapValues } from '../../runtime.ts';
import {
  ListWorldExperienceServersItem,
  ListWorldExperienceServersItemFromJSON,
  ListWorldExperienceServersItemFromJSONTyped,
  ListWorldExperienceServersItemToJSON,
} from './ListWorldExperienceServersItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListWorldExperienceServersResponse {
  /**
   * The rows.
   */
  data: Array<ListWorldExperienceServersItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListWorldExperienceServersResponseFromJSON(json: any): ListWorldExperienceServersResponse {
  return ListWorldExperienceServersResponseFromJSONTyped(json, false);
}

export function ListWorldExperienceServersResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldExperienceServersResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListWorldExperienceServersItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListWorldExperienceServersResponseToJSON(value?: ListWorldExperienceServersResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListWorldExperienceServersItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

