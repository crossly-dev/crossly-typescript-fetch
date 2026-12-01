import { exists, mapValues } from '../../runtime.ts';
export interface CreateOrderPlatformLabelQuoteResponse {
  data: { [key: string]: any; };
  meta?: { [key: string]: any; } | null;
  presentation?: { [key: string]: any; } | null;
  traceId?: string | null;
}

export function CreateOrderPlatformLabelQuoteResponseFromJSON(json: any): CreateOrderPlatformLabelQuoteResponse {
  return CreateOrderPlatformLabelQuoteResponseFromJSONTyped(json, false);
}

export function CreateOrderPlatformLabelQuoteResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOrderPlatformLabelQuoteResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': json['data'],
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
    'presentation': !exists(json, 'presentation') ? undefined : json['presentation'],
    'traceId': !exists(json, 'trace_id') ? undefined : json['trace_id'],
  };
}

export function CreateOrderPlatformLabelQuoteResponseToJSON(value?: CreateOrderPlatformLabelQuoteResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': value.data,
    'meta': value.meta,
    'presentation': value.presentation,
    'trace_id': value.traceId,
  };
}

