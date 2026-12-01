import { exists, mapValues } from '../../runtime.ts';
import {
  CreateOrderBulkMessageResponseResults,
  CreateOrderBulkMessageResponseResultsFromJSON,
  CreateOrderBulkMessageResponseResultsFromJSONTyped,
  CreateOrderBulkMessageResponseResultsToJSON,
} from './CreateOrderBulkMessageResponseResults.ts';
import {
  CreateOrderBulkMessageResponseSummary,
  CreateOrderBulkMessageResponseSummaryFromJSON,
  CreateOrderBulkMessageResponseSummaryFromJSONTyped,
  CreateOrderBulkMessageResponseSummaryToJSON,
} from './CreateOrderBulkMessageResponseSummary.ts';

export interface CreateOrderBulkMessageResponse {
  results: Array<CreateOrderBulkMessageResponseResults>;
  summary: CreateOrderBulkMessageResponseSummary;
}

export function CreateOrderBulkMessageResponseFromJSON(json: any): CreateOrderBulkMessageResponse {
  return CreateOrderBulkMessageResponseFromJSONTyped(json, false);
}

export function CreateOrderBulkMessageResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOrderBulkMessageResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'results': ((json['results'] as Array<any>).map(CreateOrderBulkMessageResponseResultsFromJSON)),
    'summary': CreateOrderBulkMessageResponseSummaryFromJSON(json['summary']),
  };
}

export function CreateOrderBulkMessageResponseToJSON(value?: CreateOrderBulkMessageResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'results': ((value.results as Array<any>).map(CreateOrderBulkMessageResponseResultsToJSON)),
    'summary': CreateOrderBulkMessageResponseSummaryToJSON(value.summary),
  };
}

