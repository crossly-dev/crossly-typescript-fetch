import { exists, mapValues } from '../../runtime.ts';
export interface GetWebhookDeliveryResponseResponse {
  statusCode?: number | null;
  body?: string | null;
  durationMs?: number | null;
}

export function GetWebhookDeliveryResponseResponseFromJSON(json: any): GetWebhookDeliveryResponseResponse {
  return GetWebhookDeliveryResponseResponseFromJSONTyped(json, false);
}

export function GetWebhookDeliveryResponseResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWebhookDeliveryResponseResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'statusCode': !exists(json, 'statusCode') ? undefined : json['statusCode'],
    'body': !exists(json, 'body') ? undefined : json['body'],
    'durationMs': !exists(json, 'durationMs') ? undefined : json['durationMs'],
  };
}

export function GetWebhookDeliveryResponseResponseToJSON(value?: GetWebhookDeliveryResponseResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'statusCode': value.statusCode,
    'body': value.body,
    'durationMs': value.durationMs,
  };
}

