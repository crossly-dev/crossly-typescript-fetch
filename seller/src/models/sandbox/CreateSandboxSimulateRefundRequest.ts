import { exists, mapValues } from '../../runtime.ts';
export interface CreateSandboxSimulateRefundRequest {
  orderId: string;
  reason?: string;
  amount?: number;
}

export function CreateSandboxSimulateRefundRequestFromJSON(json: any): CreateSandboxSimulateRefundRequest {
  return CreateSandboxSimulateRefundRequestFromJSONTyped(json, false);
}

export function CreateSandboxSimulateRefundRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateSandboxSimulateRefundRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'orderId': json['orderId'],
    'reason': !exists(json, 'reason') ? undefined : json['reason'],
    'amount': !exists(json, 'amount') ? undefined : json['amount'],
  };
}

export function CreateSandboxSimulateRefundRequestToJSON(value?: CreateSandboxSimulateRefundRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'orderId': value.orderId,
    'reason': value.reason,
    'amount': value.amount,
  };
}

