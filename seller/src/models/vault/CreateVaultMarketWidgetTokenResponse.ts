export interface CreateVaultMarketWidgetTokenResponse {
	/** Shown once. The app keeps it in the widget's storage; Crossly keeps only its hash. */
	token: string;
	scope: string;
	/** Tokens on the same phone this one replaced. */
	replaced: number;
	id: string;
	name: string;
	/** The token's public prefix (safe to show; the secret never comes back). */
	prefix: string;
	createdAt?: string | null;
	lastUsedAt?: string | null;
}
export function CreateVaultMarketWidgetTokenResponseFromJSON(json: any): CreateVaultMarketWidgetTokenResponse {
	return CreateVaultMarketWidgetTokenResponseFromJSONTyped(json, false);
}
export function CreateVaultMarketWidgetTokenResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketWidgetTokenResponse {
	if (json == null) return json;
	return {
		'token': json['token'],
		'scope': json['scope'],
		'replaced': json['replaced'],
		'id': json['id'],
		'name': json['name'],
		'prefix': json['prefix'],
		'createdAt': json['createdAt'] ?? undefined,
		'lastUsedAt': json['lastUsedAt'] ?? undefined,
	};
}
export function CreateVaultMarketWidgetTokenResponseToJSON(value?: CreateVaultMarketWidgetTokenResponse | null): any {
	if (value == null) return value;
	return {
		'token': value.token,
		'scope': value.scope,
		'replaced': value.replaced,
		'id': value.id,
		'name': value.name,
		'prefix': value.prefix,
		'createdAt': value.createdAt,
		'lastUsedAt': value.lastUsedAt,
	};
}
