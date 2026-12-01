import { exists, mapValues } from '../../runtime.ts';
export interface CreateWebhookTestRequest {
  event?: string;
}

export function CreateWebhookTestRequestFromJSON(json: any): CreateWebhookTestRequest {
  return CreateWebhookTestRequestFromJSONTyped(json, false);
}

export function CreateWebhookTestRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWebhookTestRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'event': !exists(json, 'event') ? undefined : json['event'],
  };
}

export function CreateWebhookTestRequestToJSON(value?: CreateWebhookTestRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'event': value.event,
  };
}

