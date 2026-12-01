export interface UpdateWholesaleCatalogRequest {
	minOrderQuantity?: number | null;
	casePack?: number | null;
	restockEta?: string | null;
	leadTimeDays?: number | null;
	verifiedOnly?: boolean | null;
	priceVisibility?: UpdateWholesaleCatalogRequestPriceVisibilityEnum;
	returnPresetId?: string | null;
	paymentPresetId?: string | null;
	shippingPresetId?: string | null;
	maxPerOrder?: number | null;
	backorder?: UpdateWholesaleCatalogRequestBackorderEnum;
	name?: string;
	slug?: string;
	description?: string;
	autoApprove?: UpdateWholesaleCatalogRequestAutoApproveEnum;
	requiresBusinessVerification?: boolean;
	coverImageUrl?: string | null;
	listed?: boolean;
	directoryCategories?: Array<string>;
	shipsFromRegion?: string;
	directoryBlurb?: string;
	active?: boolean;
	minOrderCents?: number | null;
	visibility?: UpdateWholesaleCatalogRequestVisibilityEnum;
}
export enum UpdateWholesaleCatalogRequestPriceVisibilityEnum {
	Approved = 'approved',
	Everyone = 'everyone'
}/**
*/
export enum UpdateWholesaleCatalogRequestBackorderEnum {
	Allow = 'allow',
	No = 'no',
	Preorder = 'preorder'
}/**
*/
export enum UpdateWholesaleCatalogRequestAutoApproveEnum {
	All = 'all',
	Never = 'never',
	Verified = 'verified'
}/**
*/
export enum UpdateWholesaleCatalogRequestVisibilityEnum {
	Link = 'link',
	Private = 'private',
	Public = 'public',
	Invite = 'invite',
	PublicPricesPrivate = 'public_prices_private',
	PrivateDiscoverable = 'private_discoverable'
}
export function UpdateWholesaleCatalogRequestFromJSON(json: any): UpdateWholesaleCatalogRequest {
	return UpdateWholesaleCatalogRequestFromJSONTyped(json, false);
}
export function UpdateWholesaleCatalogRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWholesaleCatalogRequest {
	if (json == null) return json;
	return {
		'minOrderQuantity': json['minOrderQuantity'] ?? undefined,
		'casePack': json['casePack'] ?? undefined,
		'restockEta': json['restockEta'] ?? undefined,
		'leadTimeDays': json['leadTimeDays'] ?? undefined,
		'verifiedOnly': json['verifiedOnly'] ?? undefined,
		'priceVisibility': json['priceVisibility'] ?? undefined,
		'returnPresetId': json['returnPresetId'] ?? undefined,
		'paymentPresetId': json['paymentPresetId'] ?? undefined,
		'shippingPresetId': json['shippingPresetId'] ?? undefined,
		'maxPerOrder': json['maxPerOrder'] ?? undefined,
		'backorder': json['backorder'] ?? undefined,
		'name': json['name'] ?? undefined,
		'slug': json['slug'] ?? undefined,
		'description': json['description'] ?? undefined,
		'autoApprove': json['autoApprove'] ?? undefined,
		'requiresBusinessVerification': json['requiresBusinessVerification'] ?? undefined,
		'coverImageUrl': json['coverImageUrl'] ?? undefined,
		'listed': json['listed'] ?? undefined,
		'directoryCategories': json['directoryCategories'] ?? undefined,
		'shipsFromRegion': json['shipsFromRegion'] ?? undefined,
		'directoryBlurb': json['directoryBlurb'] ?? undefined,
		'active': json['active'] ?? undefined,
		'minOrderCents': json['minOrderCents'] ?? undefined,
		'visibility': json['visibility'] ?? undefined,
	};
}
export function UpdateWholesaleCatalogRequestToJSON(value?: UpdateWholesaleCatalogRequest | null): any {
	if (value == null) return value;
	return {
		'minOrderQuantity': value.minOrderQuantity,
		'casePack': value.casePack,
		'restockEta': value.restockEta,
		'leadTimeDays': value.leadTimeDays,
		'verifiedOnly': value.verifiedOnly,
		'priceVisibility': value.priceVisibility,
		'returnPresetId': value.returnPresetId,
		'paymentPresetId': value.paymentPresetId,
		'shippingPresetId': value.shippingPresetId,
		'maxPerOrder': value.maxPerOrder,
		'backorder': value.backorder,
		'name': value.name,
		'slug': value.slug,
		'description': value.description,
		'autoApprove': value.autoApprove,
		'requiresBusinessVerification': value.requiresBusinessVerification,
		'coverImageUrl': value.coverImageUrl,
		'listed': value.listed,
		'directoryCategories': value.directoryCategories,
		'shipsFromRegion': value.shipsFromRegion,
		'directoryBlurb': value.directoryBlurb,
		'active': value.active,
		'minOrderCents': value.minOrderCents,
		'visibility': value.visibility,
	};
}
