export interface ListVaultMarketWidgetTokensItem {
	id: string;
	name: string;
	/** The token's public prefix (safe to show; the secret never comes back). */
	prefix: string;
	createdAt?: string | null;
	lastUsedAt?: string | null;
}
export function ListVaultMarketWidgetTokensItemFromJSON(json: any): ListVaultMarketWidgetTokensItem {
	return ListVaultMarketWidgetTokensItemFromJSONTyped(json, false);
}
export function ListVaultMarketWidgetTokensItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketWidgetTokensItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'name': json['name'],
		'prefix': json['prefix'],
		'createdAt': json['createdAt'] ?? undefined,
		'lastUsedAt': json['lastUsedAt'] ?? undefined,
	};
}
export function ListVaultMarketWidgetTokensItemToJSON(value?: ListVaultMarketWidgetTokensItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'name': value.name,
		'prefix': value.prefix,
		'createdAt': value.createdAt,
		'lastUsedAt': value.lastUsedAt,
	};
}
