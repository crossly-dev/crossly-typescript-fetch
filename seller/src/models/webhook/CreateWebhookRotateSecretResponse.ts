import { exists, mapValues } from '../../runtime.ts';
export interface CreateWebhookRotateSecretResponse {
  secret: string;
  rotatedAt: string;
  previousValidUntil: string;
}

export function CreateWebhookRotateSecretResponseFromJSON(json: any): CreateWebhookRotateSecretResponse {
  return CreateWebhookRotateSecretResponseFromJSONTyped(json, false);
}

export function CreateWebhookRotateSecretResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWebhookRotateSecretResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'secret': json['secret'],
    'rotatedAt': json['rotatedAt'],
    'previousValidUntil': json['previousValidUntil'],
  };
}

export function CreateWebhookRotateSecretResponseToJSON(value?: CreateWebhookRotateSecretResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'secret': value.secret,
    'rotatedAt': value.rotatedAt,
    'previousValidUntil': value.previousValidUntil,
  };
}

