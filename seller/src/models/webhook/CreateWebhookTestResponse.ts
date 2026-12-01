import { exists, mapValues } from '../../runtime.ts';
export interface CreateWebhookTestResponse {
  ok: boolean;
  deliveryId?: string | null;
  message?: string | null;
}

export function CreateWebhookTestResponseFromJSON(json: any): CreateWebhookTestResponse {
  return CreateWebhookTestResponseFromJSONTyped(json, false);
}

export function CreateWebhookTestResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWebhookTestResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'ok': json['ok'],
    'deliveryId': !exists(json, 'deliveryId') ? undefined : json['deliveryId'],
    'message': !exists(json, 'message') ? undefined : json['message'],
  };
}

export function CreateWebhookTestResponseToJSON(value?: CreateWebhookTestResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'ok': value.ok,
    'deliveryId': value.deliveryId,
    'message': value.message,
  };
}

