export interface GetIntegrationSlackChannelResponseChannels {
	id: string;
	name: string;
	isPrivate: boolean;
	/** The bot is in the channel. chat:write needs it in: the seller invites */
	isMember: boolean;
}
export function GetIntegrationSlackChannelResponseChannelsFromJSON(json: any): GetIntegrationSlackChannelResponseChannels {
	return GetIntegrationSlackChannelResponseChannelsFromJSONTyped(json, false);
}
export function GetIntegrationSlackChannelResponseChannelsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetIntegrationSlackChannelResponseChannels {
	if (json == null) return json;
	return {
		'id': json['id'],
		'name': json['name'],
		'isPrivate': json['isPrivate'],
		'isMember': json['isMember'],
	};
}
export function GetIntegrationSlackChannelResponseChannelsToJSON(value?: GetIntegrationSlackChannelResponseChannels | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'name': value.name,
		'isPrivate': value.isPrivate,
		'isMember': value.isMember,
	};
}
