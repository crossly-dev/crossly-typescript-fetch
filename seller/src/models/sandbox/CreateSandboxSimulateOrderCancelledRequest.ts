import { exists, mapValues } from '../../runtime.ts';
export interface CreateSandboxSimulateOrderCancelledRequest {
  orderId: string;
  reason?: string;
}

export function CreateSandboxSimulateOrderCancelledRequestFromJSON(json: any): CreateSandboxSimulateOrderCancelledRequest {
  return CreateSandboxSimulateOrderCancelledRequestFromJSONTyped(json, false);
}

export function CreateSandboxSimulateOrderCancelledRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateSandboxSimulateOrderCancelledRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'orderId': json['orderId'],
    'reason': !exists(json, 'reason') ? undefined : json['reason'],
  };
}

export function CreateSandboxSimulateOrderCancelledRequestToJSON(value?: CreateSandboxSimulateOrderCancelledRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'orderId': value.orderId,
    'reason': value.reason,
  };
}

