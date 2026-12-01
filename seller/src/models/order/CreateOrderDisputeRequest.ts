import { exists, mapValues } from '../../runtime.ts';
export interface CreateOrderDisputeRequest {
  reason: string;
  platformCaseId?: string;
}

export function CreateOrderDisputeRequestFromJSON(json: any): CreateOrderDisputeRequest {
  return CreateOrderDisputeRequestFromJSONTyped(json, false);
}

export function CreateOrderDisputeRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOrderDisputeRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'reason': json['reason'],
    'platformCaseId': !exists(json, 'platformCaseId') ? undefined : json['platformCaseId'],
  };
}

export function CreateOrderDisputeRequestToJSON(value?: CreateOrderDisputeRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'reason': value.reason,
    'platformCaseId': value.platformCaseId,
  };
}

