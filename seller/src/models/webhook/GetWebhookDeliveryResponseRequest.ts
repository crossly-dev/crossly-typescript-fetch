import { exists, mapValues } from '../../runtime.ts';
export interface GetWebhookDeliveryResponseRequest {
  /**
   * The body as sent (cut to REQUEST_BODY_MAX characters).
   */
  body: string;
  truncated: boolean;
  /**
   * The non-secret headers Crossly set (a json endpoint's custom header values are left out).
   */
  headers: { [key: string]: any; };
}

export function GetWebhookDeliveryResponseRequestFromJSON(json: any): GetWebhookDeliveryResponseRequest {
  return GetWebhookDeliveryResponseRequestFromJSONTyped(json, false);
}

export function GetWebhookDeliveryResponseRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWebhookDeliveryResponseRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'body': json['body'],
    'truncated': json['truncated'],
    'headers': json['headers'],
  };
}

export function GetWebhookDeliveryResponseRequestToJSON(value?: GetWebhookDeliveryResponseRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'body': value.body,
    'truncated': value.truncated,
    'headers': value.headers,
  };
}

