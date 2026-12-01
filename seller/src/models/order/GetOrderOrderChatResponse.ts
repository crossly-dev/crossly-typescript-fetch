import { exists, mapValues } from '../../runtime.ts';
import {
  GetOrderOrderChatResponseMessages,
  GetOrderOrderChatResponseMessagesFromJSON,
  GetOrderOrderChatResponseMessagesFromJSONTyped,
  GetOrderOrderChatResponseMessagesToJSON,
} from './GetOrderOrderChatResponseMessages.ts';

export interface GetOrderOrderChatResponse {
  /**
   * The Crossly order id.
   */
  orderId: string;
  platform: string;
  messages: Array<GetOrderOrderChatResponseMessages>;
  /**
   * Whether the order screen can send into this thread (the platform's `sendFromOrder` capability).
   */
  canSend: boolean;
}

export function GetOrderOrderChatResponseFromJSON(json: any): GetOrderOrderChatResponse {
  return GetOrderOrderChatResponseFromJSONTyped(json, false);
}

export function GetOrderOrderChatResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetOrderOrderChatResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'orderId': json['orderId'],
    'platform': json['platform'],
    'messages': ((json['messages'] as Array<any>).map(GetOrderOrderChatResponseMessagesFromJSON)),
    'canSend': json['canSend'],
  };
}

export function GetOrderOrderChatResponseToJSON(value?: GetOrderOrderChatResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'orderId': value.orderId,
    'platform': value.platform,
    'messages': ((value.messages as Array<any>).map(GetOrderOrderChatResponseMessagesToJSON)),
    'canSend': value.canSend,
  };
}

