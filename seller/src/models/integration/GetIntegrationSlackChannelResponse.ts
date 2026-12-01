import { GetIntegrationSlackChannelResponseChannels, GetIntegrationSlackChannelResponseChannelsFromJSON, GetIntegrationSlackChannelResponseChannelsToJSON } from './GetIntegrationSlackChannelResponseChannels.ts';
export interface GetIntegrationSlackChannelResponse {
	channels: Array<GetIntegrationSlackChannelResponseChannels>;
}
export function GetIntegrationSlackChannelResponseFromJSON(json: any): GetIntegrationSlackChannelResponse {
	return GetIntegrationSlackChannelResponseFromJSONTyped(json, false);
}
export function GetIntegrationSlackChannelResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetIntegrationSlackChannelResponse {
	if (json == null) return json;
	return {
		'channels': ((json['channels'] as Array<any>).map(GetIntegrationSlackChannelResponseChannelsFromJSON)),
	};
}
export function GetIntegrationSlackChannelResponseToJSON(value?: GetIntegrationSlackChannelResponse | null): any {
	if (value == null) return value;
	return {
		'channels': ((value.channels as Array<any>).map(GetIntegrationSlackChannelResponseChannelsToJSON)),
	};
}
