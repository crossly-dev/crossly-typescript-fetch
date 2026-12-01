import { exists, mapValues } from '../../runtime.ts';
export interface UpdateIntegrationSlackRequest {
  channelId?: string | null;
  notify?: { [key: string]: any; };
}

export function UpdateIntegrationSlackRequestFromJSON(json: any): UpdateIntegrationSlackRequest {
  return UpdateIntegrationSlackRequestFromJSONTyped(json, false);
}

export function UpdateIntegrationSlackRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateIntegrationSlackRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'channelId': !exists(json, 'channelId') ? undefined : json['channelId'],
    'notify': !exists(json, 'notify') ? undefined : json['notify'],
  };
}

export function UpdateIntegrationSlackRequestToJSON(value?: UpdateIntegrationSlackRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'channelId': value.channelId,
    'notify': value.notify,
  };
}

