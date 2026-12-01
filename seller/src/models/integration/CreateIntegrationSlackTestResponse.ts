import { exists, mapValues } from '../../runtime.ts';
export interface CreateIntegrationSlackTestResponse {
  ok: boolean;
  channelName?: string | null;
}

export function CreateIntegrationSlackTestResponseFromJSON(json: any): CreateIntegrationSlackTestResponse {
  return CreateIntegrationSlackTestResponseFromJSONTyped(json, false);
}

export function CreateIntegrationSlackTestResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateIntegrationSlackTestResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'ok': json['ok'],
    'channelName': !exists(json, 'channelName') ? undefined : json['channelName'],
  };
}

export function CreateIntegrationSlackTestResponseToJSON(value?: CreateIntegrationSlackTestResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'ok': value.ok,
    'channelName': value.channelName,
  };
}

