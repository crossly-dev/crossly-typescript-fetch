import { exists, mapValues } from '../../runtime.ts';
import {
  ListRestockPromptsItem,
  ListRestockPromptsItemFromJSON,
  ListRestockPromptsItemFromJSONTyped,
  ListRestockPromptsItemToJSON,
} from './ListRestockPromptsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListRestockPromptsResponse {
  /**
   * The rows.
   */
  data: Array<ListRestockPromptsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListRestockPromptsResponseFromJSON(json: any): ListRestockPromptsResponse {
  return ListRestockPromptsResponseFromJSONTyped(json, false);
}

export function ListRestockPromptsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListRestockPromptsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListRestockPromptsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListRestockPromptsResponseToJSON(value?: ListRestockPromptsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListRestockPromptsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

