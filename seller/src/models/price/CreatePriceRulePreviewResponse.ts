import { exists, mapValues } from '../../runtime.ts';
import {
  CreatePriceRulePreviewItem,
  CreatePriceRulePreviewItemFromJSON,
  CreatePriceRulePreviewItemFromJSONTyped,
  CreatePriceRulePreviewItemToJSON,
} from './CreatePriceRulePreviewItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface CreatePriceRulePreviewResponse {
  /**
   * The rows.
   */
  data: Array<CreatePriceRulePreviewItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function CreatePriceRulePreviewResponseFromJSON(json: any): CreatePriceRulePreviewResponse {
  return CreatePriceRulePreviewResponseFromJSONTyped(json, false);
}

export function CreatePriceRulePreviewResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreatePriceRulePreviewResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(CreatePriceRulePreviewItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function CreatePriceRulePreviewResponseToJSON(value?: CreatePriceRulePreviewResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(CreatePriceRulePreviewItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

