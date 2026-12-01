import { exists, mapValues } from '../../runtime.ts';
export interface CreateOrderMessageResponse {
  orderId: string;
  sent: boolean;
  /**
   * True when the managing app was asked to send it (action authority).
   */
  relayed?: boolean | null;
  /**
   * The managing-app command id, on a relay.
   */
  commandId?: string | null;
  platformConversationId?: string | null;
}

export function CreateOrderMessageResponseFromJSON(json: any): CreateOrderMessageResponse {
  return CreateOrderMessageResponseFromJSONTyped(json, false);
}

export function CreateOrderMessageResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOrderMessageResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'orderId': json['orderId'],
    'sent': json['sent'],
    'relayed': !exists(json, 'relayed') ? undefined : json['relayed'],
    'commandId': !exists(json, 'commandId') ? undefined : json['commandId'],
    'platformConversationId': !exists(json, 'platformConversationId') ? undefined : json['platformConversationId'],
  };
}

export function CreateOrderMessageResponseToJSON(value?: CreateOrderMessageResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'orderId': value.orderId,
    'sent': value.sent,
    'relayed': value.relayed,
    'commandId': value.commandId,
    'platformConversationId': value.platformConversationId,
  };
}

