import { exists, mapValues } from '../../runtime.ts';
export interface CreateSandboxSimulateRefundResponse {
  refundId: string;
  amount: number;
}

export function CreateSandboxSimulateRefundResponseFromJSON(json: any): CreateSandboxSimulateRefundResponse {
  return CreateSandboxSimulateRefundResponseFromJSONTyped(json, false);
}

export function CreateSandboxSimulateRefundResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateSandboxSimulateRefundResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'refundId': json['refundId'],
    'amount': json['amount'],
  };
}

export function CreateSandboxSimulateRefundResponseToJSON(value?: CreateSandboxSimulateRefundResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'refundId': value.refundId,
    'amount': value.amount,
  };
}

