import { CreateTeamInviteResponseDataStores, CreateTeamInviteResponseDataStoresFromJSON, CreateTeamInviteResponseDataStoresToJSON } from './CreateTeamInviteResponseDataStores.ts';
export interface CreateTeamInviteResponseData {
	id: string;
	inviteeEmail: string;
	stores: Array<CreateTeamInviteResponseDataStores>;
	expiresAt: string;
	acceptUrl?: string | null;
}
export function CreateTeamInviteResponseDataFromJSON(json: any): CreateTeamInviteResponseData {
	return CreateTeamInviteResponseDataFromJSONTyped(json, false);
}
export function CreateTeamInviteResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateTeamInviteResponseData {
	if (json == null) return json;
	return {
		'id': json['id'],
		'inviteeEmail': json['inviteeEmail'],
		'stores': ((json['stores'] as Array<any>).map(CreateTeamInviteResponseDataStoresFromJSON)),
		'expiresAt': json['expiresAt'],
		'acceptUrl': json['acceptUrl'] ?? undefined,
	};
}
export function CreateTeamInviteResponseDataToJSON(value?: CreateTeamInviteResponseData | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'inviteeEmail': value.inviteeEmail,
		'stores': ((value.stores as Array<any>).map(CreateTeamInviteResponseDataStoresToJSON)),
		'expiresAt': value.expiresAt,
		'acceptUrl': value.acceptUrl,
	};
}
