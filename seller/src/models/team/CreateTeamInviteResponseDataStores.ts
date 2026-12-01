export interface CreateTeamInviteResponseDataStores {
	storefrontId?: string | null;
}
export function CreateTeamInviteResponseDataStoresFromJSON(json: any): CreateTeamInviteResponseDataStores {
	return CreateTeamInviteResponseDataStoresFromJSONTyped(json, false);
}
export function CreateTeamInviteResponseDataStoresFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateTeamInviteResponseDataStores {
	if (json == null) return json;
	return {
		'storefrontId': json['storefrontId'] ?? undefined,
	};
}
export function CreateTeamInviteResponseDataStoresToJSON(value?: CreateTeamInviteResponseDataStores | null): any {
	if (value == null) return value;
	return {
		'storefrontId': value.storefrontId,
	};
}
