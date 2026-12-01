export interface TeamMemberStoreResponseDataStore {
	key: string;
	storefrontId?: string | null;
	name: string;
}
export function TeamMemberStoreResponseDataStoreFromJSON(json: any): TeamMemberStoreResponseDataStore {
	return TeamMemberStoreResponseDataStoreFromJSONTyped(json, false);
}
export function TeamMemberStoreResponseDataStoreFromJSONTyped(json: any, ignoreDiscriminator: boolean): TeamMemberStoreResponseDataStore {
	if (json == null) return json;
	return {
		'key': json['key'],
		'storefrontId': json['storefrontId'] ?? undefined,
		'name': json['name'],
	};
}
export function TeamMemberStoreResponseDataStoreToJSON(value?: TeamMemberStoreResponseDataStore | null): any {
	if (value == null) return value;
	return {
		'key': value.key,
		'storefrontId': value.storefrontId,
		'name': value.name,
	};
}
