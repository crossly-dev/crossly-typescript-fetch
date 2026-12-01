import { exists, mapValues } from '../../runtime.ts';
export interface CreateOrderBulkMessageResponseSummary {
  total: number;
  sent: number;
  failed: number;
}

export function CreateOrderBulkMessageResponseSummaryFromJSON(json: any): CreateOrderBulkMessageResponseSummary {
  return CreateOrderBulkMessageResponseSummaryFromJSONTyped(json, false);
}

export function CreateOrderBulkMessageResponseSummaryFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOrderBulkMessageResponseSummary {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'total': json['total'],
    'sent': json['sent'],
    'failed': json['failed'],
  };
}

export function CreateOrderBulkMessageResponseSummaryToJSON(value?: CreateOrderBulkMessageResponseSummary | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'total': value.total,
    'sent': value.sent,
    'failed': value.failed,
  };
}

