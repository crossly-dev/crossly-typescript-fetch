import { exists, mapValues } from '../../runtime.ts';
import {
  ListMeTemplatesItem,
  ListMeTemplatesItemFromJSON,
  ListMeTemplatesItemFromJSONTyped,
  ListMeTemplatesItemToJSON,
} from './ListMeTemplatesItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListMeTemplatesResponse {
  /**
   * The rows.
   */
  data: Array<ListMeTemplatesItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListMeTemplatesResponseFromJSON(json: any): ListMeTemplatesResponse {
  return ListMeTemplatesResponseFromJSONTyped(json, false);
}

export function ListMeTemplatesResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListMeTemplatesResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListMeTemplatesItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListMeTemplatesResponseToJSON(value?: ListMeTemplatesResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListMeTemplatesItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

