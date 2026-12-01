import { exists, mapValues } from '../../runtime.ts';
export interface CreateAccountReconfirmDeletionRequest {
  confirmEmail?: string;
}

export function CreateAccountReconfirmDeletionRequestFromJSON(json: any): CreateAccountReconfirmDeletionRequest {
  return CreateAccountReconfirmDeletionRequestFromJSONTyped(json, false);
}

export function CreateAccountReconfirmDeletionRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateAccountReconfirmDeletionRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'confirmEmail': !exists(json, 'confirmEmail') ? undefined : json['confirmEmail'],
  };
}

export function CreateAccountReconfirmDeletionRequestToJSON(value?: CreateAccountReconfirmDeletionRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'confirmEmail': value.confirmEmail,
  };
}

