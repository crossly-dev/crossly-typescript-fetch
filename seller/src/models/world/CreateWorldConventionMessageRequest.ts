import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldConventionMessageRequest {
  body: string;
  toUserId?: string | null;
}

export function CreateWorldConventionMessageRequestFromJSON(json: any): CreateWorldConventionMessageRequest {
  return CreateWorldConventionMessageRequestFromJSONTyped(json, false);
}

export function CreateWorldConventionMessageRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldConventionMessageRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'body': json['body'],
    'toUserId': !exists(json, 'toUserId') ? undefined : json['toUserId'],
  };
}

export function CreateWorldConventionMessageRequestToJSON(value?: CreateWorldConventionMessageRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'body': value.body,
    'toUserId': value.toUserId,
  };
}

