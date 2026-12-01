import { exists, mapValues } from '../../runtime.ts';
export interface CreateOrderBulkCancelResponseSummary {
  total: number;
  eligible: number;
  ineligible: number;
  cancelled: number;
  failed: number;
}

export function CreateOrderBulkCancelResponseSummaryFromJSON(json: any): CreateOrderBulkCancelResponseSummary {
  return CreateOrderBulkCancelResponseSummaryFromJSONTyped(json, false);
}

export function CreateOrderBulkCancelResponseSummaryFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOrderBulkCancelResponseSummary {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'total': json['total'],
    'eligible': json['eligible'],
    'ineligible': json['ineligible'],
    'cancelled': json['cancelled'],
    'failed': json['failed'],
  };
}

export function CreateOrderBulkCancelResponseSummaryToJSON(value?: CreateOrderBulkCancelResponseSummary | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'total': value.total,
    'eligible': value.eligible,
    'ineligible': value.ineligible,
    'cancelled': value.cancelled,
    'failed': value.failed,
  };
}

