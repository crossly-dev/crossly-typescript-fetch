import { exists, mapValues } from '../../runtime.ts';
import {
  CreateDetectedEventRuleReorderResponseData,
  CreateDetectedEventRuleReorderResponseDataFromJSON,
  CreateDetectedEventRuleReorderResponseDataFromJSONTyped,
  CreateDetectedEventRuleReorderResponseDataToJSON,
} from './CreateDetectedEventRuleReorderResponseData.ts';
import {
  CreateDetectedEventRuleReorderResponsePagination,
  CreateDetectedEventRuleReorderResponsePaginationFromJSON,
  CreateDetectedEventRuleReorderResponsePaginationFromJSONTyped,
  CreateDetectedEventRuleReorderResponsePaginationToJSON,
} from './CreateDetectedEventRuleReorderResponsePagination.ts';

export interface CreateDetectedEventRuleReorderResponse {
  data: Array<CreateDetectedEventRuleReorderResponseData>;
  pagination: CreateDetectedEventRuleReorderResponsePagination;
  meta?: { [key: string]: any; } | null;
}

export function CreateDetectedEventRuleReorderResponseFromJSON(json: any): CreateDetectedEventRuleReorderResponse {
  return CreateDetectedEventRuleReorderResponseFromJSONTyped(json, false);
}

export function CreateDetectedEventRuleReorderResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateDetectedEventRuleReorderResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(CreateDetectedEventRuleReorderResponseDataFromJSON)),
    'pagination': CreateDetectedEventRuleReorderResponsePaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function CreateDetectedEventRuleReorderResponseToJSON(value?: CreateDetectedEventRuleReorderResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(CreateDetectedEventRuleReorderResponseDataToJSON)),
    'pagination': CreateDetectedEventRuleReorderResponsePaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

