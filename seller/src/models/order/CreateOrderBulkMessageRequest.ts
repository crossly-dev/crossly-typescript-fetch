import { exists, mapValues } from '../../runtime.ts';
export interface CreateOrderBulkMessageRequest {
  orderIds: Array<string>;
  /**
   * The message as typed; {buyer} {item} {price} {tracking} are filled per order.
   */
  body?: string;
  /**
   * A saved reply (canned response) id instead of a body.
   */
  templateId?: string;
  subject?: string;
}

export function CreateOrderBulkMessageRequestFromJSON(json: any): CreateOrderBulkMessageRequest {
  return CreateOrderBulkMessageRequestFromJSONTyped(json, false);
}

export function CreateOrderBulkMessageRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOrderBulkMessageRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'orderIds': json['orderIds'],
    'body': !exists(json, 'body') ? undefined : json['body'],
    'templateId': !exists(json, 'templateId') ? undefined : json['templateId'],
    'subject': !exists(json, 'subject') ? undefined : json['subject'],
  };
}

export function CreateOrderBulkMessageRequestToJSON(value?: CreateOrderBulkMessageRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'orderIds': value.orderIds,
    'body': value.body,
    'templateId': value.templateId,
    'subject': value.subject,
  };
}

