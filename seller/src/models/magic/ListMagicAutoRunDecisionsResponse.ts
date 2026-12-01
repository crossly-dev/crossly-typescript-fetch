import { exists, mapValues } from '../../runtime.ts';
import {
  ListMagicAutoRunDecisionsItem,
  ListMagicAutoRunDecisionsItemFromJSON,
  ListMagicAutoRunDecisionsItemFromJSONTyped,
  ListMagicAutoRunDecisionsItemToJSON,
} from './ListMagicAutoRunDecisionsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListMagicAutoRunDecisionsResponse {
  /**
   * The rows.
   */
  data: Array<ListMagicAutoRunDecisionsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListMagicAutoRunDecisionsResponseFromJSON(json: any): ListMagicAutoRunDecisionsResponse {
  return ListMagicAutoRunDecisionsResponseFromJSONTyped(json, false);
}

export function ListMagicAutoRunDecisionsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListMagicAutoRunDecisionsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListMagicAutoRunDecisionsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListMagicAutoRunDecisionsResponseToJSON(value?: ListMagicAutoRunDecisionsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListMagicAutoRunDecisionsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

