import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldContestJoinResponseDataPayment {
  clientSecret?: string | null;
}

export function CreateWorldContestJoinResponseDataPaymentFromJSON(json: any): CreateWorldContestJoinResponseDataPayment {
  return CreateWorldContestJoinResponseDataPaymentFromJSONTyped(json, false);
}

export function CreateWorldContestJoinResponseDataPaymentFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldContestJoinResponseDataPayment {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'clientSecret': !exists(json, 'clientSecret') ? undefined : json['clientSecret'],
  };
}

export function CreateWorldContestJoinResponseDataPaymentToJSON(value?: CreateWorldContestJoinResponseDataPayment | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'clientSecret': value.clientSecret,
  };
}

