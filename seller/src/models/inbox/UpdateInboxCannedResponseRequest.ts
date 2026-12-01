import { exists, mapValues } from '../../runtime.ts';
export interface UpdateInboxCannedResponseRequest {
  name?: string;
  body?: string;
}

export function UpdateInboxCannedResponseRequestFromJSON(json: any): UpdateInboxCannedResponseRequest {
  return UpdateInboxCannedResponseRequestFromJSONTyped(json, false);
}

export function UpdateInboxCannedResponseRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateInboxCannedResponseRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': !exists(json, 'name') ? undefined : json['name'],
    'body': !exists(json, 'body') ? undefined : json['body'],
  };
}

export function UpdateInboxCannedResponseRequestToJSON(value?: UpdateInboxCannedResponseRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'name': value.name,
    'body': value.body,
  };
}

