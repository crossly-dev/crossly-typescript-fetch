import { exists, mapValues } from '../../runtime.ts';
export interface CreateOrderBulkMarkCompletedResponseResults {
  orderId: string;
  ok: boolean;
  error?: string | null;
}

export function CreateOrderBulkMarkCompletedResponseResultsFromJSON(json: any): CreateOrderBulkMarkCompletedResponseResults {
  return CreateOrderBulkMarkCompletedResponseResultsFromJSONTyped(json, false);
}

export function CreateOrderBulkMarkCompletedResponseResultsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOrderBulkMarkCompletedResponseResults {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'orderId': json['orderId'],
    'ok': json['ok'],
    'error': !exists(json, 'error') ? undefined : json['error'],
  };
}

export function CreateOrderBulkMarkCompletedResponseResultsToJSON(value?: CreateOrderBulkMarkCompletedResponseResults | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'orderId': value.orderId,
    'ok': value.ok,
    'error': value.error,
  };
}

