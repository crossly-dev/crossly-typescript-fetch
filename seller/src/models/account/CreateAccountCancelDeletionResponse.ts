import { exists, mapValues } from '../../runtime.ts';
export interface CreateAccountCancelDeletionResponse {
  cancelled: boolean;
  billingResumed: boolean;
}

export function CreateAccountCancelDeletionResponseFromJSON(json: any): CreateAccountCancelDeletionResponse {
  return CreateAccountCancelDeletionResponseFromJSONTyped(json, false);
}

export function CreateAccountCancelDeletionResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateAccountCancelDeletionResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'cancelled': json['cancelled'],
    'billingResumed': json['billingResumed'],
  };
}

export function CreateAccountCancelDeletionResponseToJSON(value?: CreateAccountCancelDeletionResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'cancelled': value.cancelled,
    'billingResumed': value.billingResumed,
  };
}

