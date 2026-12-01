import { exists, mapValues } from '../../runtime.ts';
import {
  UpdateWebhookResponseWebhook,
  UpdateWebhookResponseWebhookFromJSON,
  UpdateWebhookResponseWebhookFromJSONTyped,
  UpdateWebhookResponseWebhookToJSON,
} from './UpdateWebhookResponseWebhook.ts';

export interface UpdateWebhookResponse {
  webhook: UpdateWebhookResponseWebhook;
}

export function UpdateWebhookResponseFromJSON(json: any): UpdateWebhookResponse {
  return UpdateWebhookResponseFromJSONTyped(json, false);
}

export function UpdateWebhookResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWebhookResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'webhook': UpdateWebhookResponseWebhookFromJSON(json['webhook']),
  };
}

export function UpdateWebhookResponseToJSON(value?: UpdateWebhookResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'webhook': UpdateWebhookResponseWebhookToJSON(value.webhook),
  };
}

