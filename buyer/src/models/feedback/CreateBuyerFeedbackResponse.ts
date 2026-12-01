import { exists, mapValues } from '../../runtime.ts';
import {
  CreateBuyerFeedbackItem,
  CreateBuyerFeedbackItemFromJSON,
  CreateBuyerFeedbackItemFromJSONTyped,
  CreateBuyerFeedbackItemToJSON,
} from './CreateBuyerFeedbackItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface CreateBuyerFeedbackResponse {
  /**
   * The rows.
   */
  data: Array<CreateBuyerFeedbackItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function CreateBuyerFeedbackResponseFromJSON(json: any): CreateBuyerFeedbackResponse {
  return CreateBuyerFeedbackResponseFromJSONTyped(json, false);
}

export function CreateBuyerFeedbackResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerFeedbackResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(CreateBuyerFeedbackItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function CreateBuyerFeedbackResponseToJSON(value?: CreateBuyerFeedbackResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(CreateBuyerFeedbackItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

