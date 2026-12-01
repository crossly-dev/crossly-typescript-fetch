import { exists, mapValues } from '../../runtime.ts';
export interface CreateAccountRequestDeletionRequest {
  reason?: string;
  /**
   * The account's email address, typed: the same confirmation the dashboard asks for.
   */
  confirmEmail?: string;
}

export function CreateAccountRequestDeletionRequestFromJSON(json: any): CreateAccountRequestDeletionRequest {
  return CreateAccountRequestDeletionRequestFromJSONTyped(json, false);
}

export function CreateAccountRequestDeletionRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateAccountRequestDeletionRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'reason': !exists(json, 'reason') ? undefined : json['reason'],
    'confirmEmail': !exists(json, 'confirmEmail') ? undefined : json['confirmEmail'],
  };
}

export function CreateAccountRequestDeletionRequestToJSON(value?: CreateAccountRequestDeletionRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'reason': value.reason,
    'confirmEmail': value.confirmEmail,
  };
}

