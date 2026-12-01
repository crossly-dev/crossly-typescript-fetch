import { exists, mapValues } from '../../runtime.ts';
export interface CreateOrderOrderChatRequest {
  body: string;
}

export function CreateOrderOrderChatRequestFromJSON(json: any): CreateOrderOrderChatRequest {
  return CreateOrderOrderChatRequestFromJSONTyped(json, false);
}

export function CreateOrderOrderChatRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOrderOrderChatRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'body': json['body'],
  };
}

export function CreateOrderOrderChatRequestToJSON(value?: CreateOrderOrderChatRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'body': value.body,
  };
}

