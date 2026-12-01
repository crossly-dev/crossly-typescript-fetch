import { GetIntegrationSlackResponseInstallationsNotify, GetIntegrationSlackResponseInstallationsNotifyFromJSON, GetIntegrationSlackResponseInstallationsNotifyToJSON } from './GetIntegrationSlackResponseInstallationsNotify.ts';
export interface GetIntegrationSlackResponseInstallations {
	id: string;
	teamId: string;
	teamName?: string | null;
	storefrontId: string;
	channelId?: string | null;
	channelName?: string | null;
	notify: GetIntegrationSlackResponseInstallationsNotify;
	status: GetIntegrationSlackResponseInstallationsStatusEnum;
	installedAt: string;
	installedBy?: string | null;
}
export enum GetIntegrationSlackResponseInstallationsStatusEnum {
	Active = 'active',
	Revoked = 'revoked'
}
export function GetIntegrationSlackResponseInstallationsFromJSON(json: any): GetIntegrationSlackResponseInstallations {
	return GetIntegrationSlackResponseInstallationsFromJSONTyped(json, false);
}
export function GetIntegrationSlackResponseInstallationsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetIntegrationSlackResponseInstallations {
	if (json == null) return json;
	return {
		'id': json['id'],
		'teamId': json['teamId'],
		'teamName': json['teamName'] ?? undefined,
		'storefrontId': json['storefrontId'],
		'channelId': json['channelId'] ?? undefined,
		'channelName': json['channelName'] ?? undefined,
		'notify': GetIntegrationSlackResponseInstallationsNotifyFromJSON(json['notify']),
		'status': json['status'],
		'installedAt': json['installedAt'],
		'installedBy': json['installedBy'] ?? undefined,
	};
}
export function GetIntegrationSlackResponseInstallationsToJSON(value?: GetIntegrationSlackResponseInstallations | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'teamId': value.teamId,
		'teamName': value.teamName,
		'storefrontId': value.storefrontId,
		'channelId': value.channelId,
		'channelName': value.channelName,
		'notify': GetIntegrationSlackResponseInstallationsNotifyToJSON(value.notify),
		'status': value.status,
		'installedAt': value.installedAt,
		'installedBy': value.installedBy,
	};
}
