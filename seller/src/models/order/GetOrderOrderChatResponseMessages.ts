import { exists, mapValues } from '../../runtime.ts';
export interface GetOrderOrderChatResponseMessages {
  /**
   * Stable per message (re-reads return the same id; it is the inbox row's platform message id).
   */
  id: string;
  sender: GetOrderOrderChatResponseMessagesSenderEnum;
  body: string;
  /**
   * ISO 8601.
   */
  sentAt: string;
  /**
   * Image URLs on the marketplace's CDN; absent when the message has none.
   */
  attachments?: Array<string> | null;
}

export enum GetOrderOrderChatResponseMessagesSenderEnum {
  Platform = 'platform',
  Seller = 'seller',
  Buyer = 'buyer'
}

export function GetOrderOrderChatResponseMessagesFromJSON(json: any): GetOrderOrderChatResponseMessages {
  return GetOrderOrderChatResponseMessagesFromJSONTyped(json, false);
}

export function GetOrderOrderChatResponseMessagesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetOrderOrderChatResponseMessages {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'sender': json['sender'],
    'body': json['body'],
    'sentAt': json['sentAt'],
    'attachments': !exists(json, 'attachments') ? undefined : json['attachments'],
  };
}

export function GetOrderOrderChatResponseMessagesToJSON(value?: GetOrderOrderChatResponseMessages | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'sender': value.sender,
    'body': value.body,
    'sentAt': value.sentAt,
    'attachments': value.attachments,
  };
}

