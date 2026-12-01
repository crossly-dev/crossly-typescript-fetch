export interface CreateVaultMarketIdentityStartResponse {
	alreadyVerified?: boolean;
	url?: string | null;
	clientSecret?: string | null;
}
export function CreateVaultMarketIdentityStartResponseFromJSON(json: any): CreateVaultMarketIdentityStartResponse {
	return CreateVaultMarketIdentityStartResponseFromJSONTyped(json, false);
}
export function CreateVaultMarketIdentityStartResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketIdentityStartResponse {
	if (json == null) return json;
	return {
		'alreadyVerified': json['alreadyVerified'] ?? undefined,
		'url': json['url'] ?? undefined,
		'clientSecret': json['clientSecret'] ?? undefined,
	};
}
export function CreateVaultMarketIdentityStartResponseToJSON(value?: CreateVaultMarketIdentityStartResponse | null): any {
	if (value == null) return value;
	return {
		'alreadyVerified': value.alreadyVerified,
		'url': value.url,
		'clientSecret': value.clientSecret,
	};
}
