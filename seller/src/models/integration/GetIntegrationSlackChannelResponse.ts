import { exists, mapValues } from '../../runtime.ts';
import {
  GetIntegrationSlackChannelResponseChannels,
  GetIntegrationSlackChannelResponseChannelsFromJSON,
  GetIntegrationSlackChannelResponseChannelsFromJSONTyped,
  GetIntegrationSlackChannelResponseChannelsToJSON,
} from './GetIntegrationSlackChannelResponseChannels.ts';

export interface GetIntegrationSlackChannelResponse {
  channels: Array<GetIntegrationSlackChannelResponseChannels>;
}

export function GetIntegrationSlackChannelResponseFromJSON(json: any): GetIntegrationSlackChannelResponse {
  return GetIntegrationSlackChannelResponseFromJSONTyped(json, false);
}

export function GetIntegrationSlackChannelResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetIntegrationSlackChannelResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'channels': ((json['channels'] as Array<any>).map(GetIntegrationSlackChannelResponseChannelsFromJSON)),
  };
}

export function GetIntegrationSlackChannelResponseToJSON(value?: GetIntegrationSlackChannelResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'channels': ((value.channels as Array<any>).map(GetIntegrationSlackChannelResponseChannelsToJSON)),
  };
}

