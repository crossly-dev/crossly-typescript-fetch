import { exists, mapValues } from '../../runtime.ts';
import {
  ListCreatorItemModelsItem,
  ListCreatorItemModelsItemFromJSON,
  ListCreatorItemModelsItemFromJSONTyped,
  ListCreatorItemModelsItemToJSON,
} from './ListCreatorItemModelsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListCreatorItemModelsResponse {
  /**
   * The rows.
   */
  data: Array<ListCreatorItemModelsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListCreatorItemModelsResponseFromJSON(json: any): ListCreatorItemModelsResponse {
  return ListCreatorItemModelsResponseFromJSONTyped(json, false);
}

export function ListCreatorItemModelsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListCreatorItemModelsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListCreatorItemModelsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListCreatorItemModelsResponseToJSON(value?: ListCreatorItemModelsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListCreatorItemModelsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

