import { exists, mapValues } from '../../runtime.ts';
export interface CreateEmailProviderWebhookUrlResponseData {
  webhookUrl: string;
}

export function CreateEmailProviderWebhookUrlResponseDataFromJSON(json: any): CreateEmailProviderWebhookUrlResponseData {
  return CreateEmailProviderWebhookUrlResponseDataFromJSONTyped(json, false);
}

export function CreateEmailProviderWebhookUrlResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateEmailProviderWebhookUrlResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'webhookUrl': json['webhookUrl'],
  };
}

export function CreateEmailProviderWebhookUrlResponseDataToJSON(value?: CreateEmailProviderWebhookUrlResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'webhookUrl': value.webhookUrl,
  };
}

