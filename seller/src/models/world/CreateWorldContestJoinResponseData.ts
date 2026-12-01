import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorldContestJoinResponseDataPayment,
  CreateWorldContestJoinResponseDataPaymentFromJSON,
  CreateWorldContestJoinResponseDataPaymentFromJSONTyped,
  CreateWorldContestJoinResponseDataPaymentToJSON,
} from './CreateWorldContestJoinResponseDataPayment.ts';

export interface CreateWorldContestJoinResponseData {
  entryId: string;
  payment?: CreateWorldContestJoinResponseDataPayment | null;
}

export function CreateWorldContestJoinResponseDataFromJSON(json: any): CreateWorldContestJoinResponseData {
  return CreateWorldContestJoinResponseDataFromJSONTyped(json, false);
}

export function CreateWorldContestJoinResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldContestJoinResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'entryId': json['entryId'],
    'payment': !exists(json, 'payment') ? undefined : CreateWorldContestJoinResponseDataPaymentFromJSON(json['payment']),
  };
}

export function CreateWorldContestJoinResponseDataToJSON(value?: CreateWorldContestJoinResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'entryId': value.entryId,
    'payment': CreateWorldContestJoinResponseDataPaymentToJSON(value.payment),
  };
}

