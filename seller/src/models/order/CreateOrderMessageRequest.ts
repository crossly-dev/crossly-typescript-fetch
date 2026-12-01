import { exists, mapValues } from '../../runtime.ts';
export interface CreateOrderMessageRequest {
  body: string;
  subject?: string;
}

export function CreateOrderMessageRequestFromJSON(json: any): CreateOrderMessageRequest {
  return CreateOrderMessageRequestFromJSONTyped(json, false);
}

export function CreateOrderMessageRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOrderMessageRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'body': json['body'],
    'subject': !exists(json, 'subject') ? undefined : json['subject'],
  };
}

export function CreateOrderMessageRequestToJSON(value?: CreateOrderMessageRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'body': value.body,
    'subject': value.subject,
  };
}

