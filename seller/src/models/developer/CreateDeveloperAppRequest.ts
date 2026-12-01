export interface CreateDeveloperAppRequest {
	name: string;
	description?: string | null;
	homepageUrl?: string | null;
	logoUrl?: string | null;
	redirectUris: Array<string>;
	scopes: Array<string>;
	isPublic?: boolean;
	tagline?: string | null;
	category?: string | null;
	screenshots?: Array<string>;
	supportEmail?: string | null;
	supportUrl?: string | null;
	privacyUrl?: string | null;
	termsUrl?: string | null;
	monetization?: CreateDeveloperAppRequestMonetizationEnum;
	revShareBps?: number | null;
	revShareCapCents?: number | null;
	revShareMinOrderCents?: number | null;
	payoutMethod?: CreateDeveloperAppRequestPayoutMethodEnum;
	storefrontId?: string;
}
export enum CreateDeveloperAppRequestMonetizationEnum {
	Free = 'free',
	RevenueShare = 'revenue_share'
}/**
*/
export enum CreateDeveloperAppRequestPayoutMethodEnum {
	External = 'external',
	Cbx = 'cbx'
}
export function CreateDeveloperAppRequestFromJSON(json: any): CreateDeveloperAppRequest {
	return CreateDeveloperAppRequestFromJSONTyped(json, false);
}
export function CreateDeveloperAppRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateDeveloperAppRequest {
	if (json == null) return json;
	return {
		'name': json['name'],
		'description': json['description'] ?? undefined,
		'homepageUrl': json['homepageUrl'] ?? undefined,
		'logoUrl': json['logoUrl'] ?? undefined,
		'redirectUris': json['redirectUris'],
		'scopes': json['scopes'],
		'isPublic': json['isPublic'] ?? undefined,
		'tagline': json['tagline'] ?? undefined,
		'category': json['category'] ?? undefined,
		'screenshots': json['screenshots'] ?? undefined,
		'supportEmail': json['supportEmail'] ?? undefined,
		'supportUrl': json['supportUrl'] ?? undefined,
		'privacyUrl': json['privacyUrl'] ?? undefined,
		'termsUrl': json['termsUrl'] ?? undefined,
		'monetization': json['monetization'] ?? undefined,
		'revShareBps': json['revShareBps'] ?? undefined,
		'revShareCapCents': json['revShareCapCents'] ?? undefined,
		'revShareMinOrderCents': json['revShareMinOrderCents'] ?? undefined,
		'payoutMethod': json['payoutMethod'] ?? undefined,
		'storefrontId': json['storefrontId'] ?? undefined,
	};
}
export function CreateDeveloperAppRequestToJSON(value?: CreateDeveloperAppRequest | null): any {
	if (value == null) return value;
	return {
		'name': value.name,
		'description': value.description,
		'homepageUrl': value.homepageUrl,
		'logoUrl': value.logoUrl,
		'redirectUris': value.redirectUris,
		'scopes': value.scopes,
		'isPublic': value.isPublic,
		'tagline': value.tagline,
		'category': value.category,
		'screenshots': value.screenshots,
		'supportEmail': value.supportEmail,
		'supportUrl': value.supportUrl,
		'privacyUrl': value.privacyUrl,
		'termsUrl': value.termsUrl,
		'monetization': value.monetization,
		'revShareBps': value.revShareBps,
		'revShareCapCents': value.revShareCapCents,
		'revShareMinOrderCents': value.revShareMinOrderCents,
		'payoutMethod': value.payoutMethod,
		'storefrontId': value.storefrontId,
	};
}
