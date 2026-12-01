import { exists, mapValues } from '../../runtime.ts';
export interface UpdateInboxCannedResponseOrderRequest {
  ids: Array<string>;
}

export function UpdateInboxCannedResponseOrderRequestFromJSON(json: any): UpdateInboxCannedResponseOrderRequest {
  return UpdateInboxCannedResponseOrderRequestFromJSONTyped(json, false);
}

export function UpdateInboxCannedResponseOrderRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateInboxCannedResponseOrderRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'ids': json['ids'],
  };
}

export function UpdateInboxCannedResponseOrderRequestToJSON(value?: UpdateInboxCannedResponseOrderRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'ids': value.ids,
  };
}

