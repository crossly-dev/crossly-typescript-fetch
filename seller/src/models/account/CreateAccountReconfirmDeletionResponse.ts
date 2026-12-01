import { exists, mapValues } from '../../runtime.ts';
export interface CreateAccountReconfirmDeletionResponse {
  id: string;
  scheduledFor: Date;
  reconfirmed: boolean;
}

export function CreateAccountReconfirmDeletionResponseFromJSON(json: any): CreateAccountReconfirmDeletionResponse {
  return CreateAccountReconfirmDeletionResponseFromJSONTyped(json, false);
}

export function CreateAccountReconfirmDeletionResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateAccountReconfirmDeletionResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'scheduledFor': (new Date(json['scheduledFor'])),
    'reconfirmed': json['reconfirmed'],
  };
}

export function CreateAccountReconfirmDeletionResponseToJSON(value?: CreateAccountReconfirmDeletionResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'scheduledFor': (value.scheduledFor.toISOString()),
    'reconfirmed': value.reconfirmed,
  };
}

