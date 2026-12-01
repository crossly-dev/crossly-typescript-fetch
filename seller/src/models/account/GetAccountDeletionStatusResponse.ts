import { exists, mapValues } from '../../runtime.ts';
import {
  GetAccountDeletionStatusResponsePending,
  GetAccountDeletionStatusResponsePendingFromJSON,
  GetAccountDeletionStatusResponsePendingFromJSONTyped,
  GetAccountDeletionStatusResponsePendingToJSON,
} from './GetAccountDeletionStatusResponsePending.ts';

export interface GetAccountDeletionStatusResponse {
  pending?: GetAccountDeletionStatusResponsePending | null;
}

export function GetAccountDeletionStatusResponseFromJSON(json: any): GetAccountDeletionStatusResponse {
  return GetAccountDeletionStatusResponseFromJSONTyped(json, false);
}

export function GetAccountDeletionStatusResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAccountDeletionStatusResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'pending': !exists(json, 'pending') ? undefined : GetAccountDeletionStatusResponsePendingFromJSON(json['pending']),
  };
}

export function GetAccountDeletionStatusResponseToJSON(value?: GetAccountDeletionStatusResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'pending': GetAccountDeletionStatusResponsePendingToJSON(value.pending),
  };
}

