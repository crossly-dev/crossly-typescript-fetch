export interface ListVaultMarketWorldCohostsItemCreator {
	handle?: string | null;
	displayName: string;
	avatarUrl?: string | null;
	profileUrl?: string | null;
}
export function ListVaultMarketWorldCohostsItemCreatorFromJSON(json: any): ListVaultMarketWorldCohostsItemCreator {
	return ListVaultMarketWorldCohostsItemCreatorFromJSONTyped(json, false);
}
export function ListVaultMarketWorldCohostsItemCreatorFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketWorldCohostsItemCreator {
	if (json == null) return json;
	return {
		'handle': json['handle'] ?? undefined,
		'displayName': json['displayName'],
		'avatarUrl': json['avatarUrl'] ?? undefined,
		'profileUrl': json['profileUrl'] ?? undefined,
	};
}
export function ListVaultMarketWorldCohostsItemCreatorToJSON(value?: ListVaultMarketWorldCohostsItemCreator | null): any {
	if (value == null) return value;
	return {
		'handle': value.handle,
		'displayName': value.displayName,
		'avatarUrl': value.avatarUrl,
		'profileUrl': value.profileUrl,
	};
}
