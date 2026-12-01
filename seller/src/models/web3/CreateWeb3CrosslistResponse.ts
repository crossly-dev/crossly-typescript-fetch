import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWeb3CrosslistItem,
  CreateWeb3CrosslistItemFromJSON,
  CreateWeb3CrosslistItemFromJSONTyped,
  CreateWeb3CrosslistItemToJSON,
} from './CreateWeb3CrosslistItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface CreateWeb3CrosslistResponse {
  /**
   * The rows.
   */
  data: Array<CreateWeb3CrosslistItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function CreateWeb3CrosslistResponseFromJSON(json: any): CreateWeb3CrosslistResponse {
  return CreateWeb3CrosslistResponseFromJSONTyped(json, false);
}

export function CreateWeb3CrosslistResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWeb3CrosslistResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(CreateWeb3CrosslistItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function CreateWeb3CrosslistResponseToJSON(value?: CreateWeb3CrosslistResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(CreateWeb3CrosslistItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

