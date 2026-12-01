/** false on a channel = the routed teammates never get this group on it. */
export interface UpdateTeamAlertRoutingRequestChannels {
	email?: boolean;
	push?: boolean;
	inApp?: boolean;
}
export function UpdateTeamAlertRoutingRequestChannelsFromJSON(json: any): UpdateTeamAlertRoutingRequestChannels {
	return UpdateTeamAlertRoutingRequestChannelsFromJSONTyped(json, false);
}
export function UpdateTeamAlertRoutingRequestChannelsFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateTeamAlertRoutingRequestChannels {
	if (json == null) return json;
	return {
		'email': json['email'] ?? undefined,
		'push': json['push'] ?? undefined,
		'inApp': json['inApp'] ?? undefined,
	};
}
export function UpdateTeamAlertRoutingRequestChannelsToJSON(value?: UpdateTeamAlertRoutingRequestChannels | null): any {
	if (value == null) return value;
	return {
		'email': value.email,
		'push': value.push,
		'inApp': value.inApp,
	};
}
