import { exists, mapValues } from '../../runtime.ts';
import {
  ListConversationMessagesItem,
  ListConversationMessagesItemFromJSON,
  ListConversationMessagesItemFromJSONTyped,
  ListConversationMessagesItemToJSON,
} from './ListConversationMessagesItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListConversationMessagesResponse {
  /**
   * The rows.
   */
  data: Array<ListConversationMessagesItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListConversationMessagesResponseFromJSON(json: any): ListConversationMessagesResponse {
  return ListConversationMessagesResponseFromJSONTyped(json, false);
}

export function ListConversationMessagesResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListConversationMessagesResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListConversationMessagesItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListConversationMessagesResponseToJSON(value?: ListConversationMessagesResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListConversationMessagesItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

