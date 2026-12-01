import { exists, mapValues } from '../../runtime.ts';
import {
  ListWorldQuestsItem,
  ListWorldQuestsItemFromJSON,
  ListWorldQuestsItemFromJSONTyped,
  ListWorldQuestsItemToJSON,
} from './ListWorldQuestsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListWorldQuestsResponse {
  /**
   * The rows.
   */
  data: Array<ListWorldQuestsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListWorldQuestsResponseFromJSON(json: any): ListWorldQuestsResponse {
  return ListWorldQuestsResponseFromJSONTyped(json, false);
}

export function ListWorldQuestsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldQuestsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListWorldQuestsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListWorldQuestsResponseToJSON(value?: ListWorldQuestsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListWorldQuestsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

