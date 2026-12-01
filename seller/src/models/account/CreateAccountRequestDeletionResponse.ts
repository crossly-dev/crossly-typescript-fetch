import { exists, mapValues } from '../../runtime.ts';
export interface CreateAccountRequestDeletionResponse {
  id: string;
  scheduledFor: Date;
  graceDays: number;
  subscriptionsEnding: number;
}

export function CreateAccountRequestDeletionResponseFromJSON(json: any): CreateAccountRequestDeletionResponse {
  return CreateAccountRequestDeletionResponseFromJSONTyped(json, false);
}

export function CreateAccountRequestDeletionResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateAccountRequestDeletionResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'scheduledFor': (new Date(json['scheduledFor'])),
    'graceDays': json['graceDays'],
    'subscriptionsEnding': json['subscriptionsEnding'],
  };
}

export function CreateAccountRequestDeletionResponseToJSON(value?: CreateAccountRequestDeletionResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'scheduledFor': (value.scheduledFor.toISOString()),
    'graceDays': value.graceDays,
    'subscriptionsEnding': value.subscriptionsEnding,
  };
}

