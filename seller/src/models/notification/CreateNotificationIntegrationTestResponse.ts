import { exists, mapValues } from '../../runtime.ts';
export interface CreateNotificationIntegrationTestResponse {
  ok: boolean;
  status: number;
}

export function CreateNotificationIntegrationTestResponseFromJSON(json: any): CreateNotificationIntegrationTestResponse {
  return CreateNotificationIntegrationTestResponseFromJSONTyped(json, false);
}

export function CreateNotificationIntegrationTestResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateNotificationIntegrationTestResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'ok': json['ok'],
    'status': json['status'],
  };
}

export function CreateNotificationIntegrationTestResponseToJSON(value?: CreateNotificationIntegrationTestResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'ok': value.ok,
    'status': value.status,
  };
}

