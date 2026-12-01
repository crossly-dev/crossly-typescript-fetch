export interface CreateWholesaleCatalogRequest {
	name: string;
	minOrderQuantity?: number | null;
	casePack?: number | null;
	restockEta?: string | null;
	leadTimeDays?: number | null;
	verifiedOnly?: boolean | null;
	priceVisibility?: CreateWholesaleCatalogRequestPriceVisibilityEnum;
	returnPresetId?: string | null;
	paymentPresetId?: string | null;
	shippingPresetId?: string | null;
	maxPerOrder?: number | null;
	backorder?: CreateWholesaleCatalogRequestBackorderEnum;
	slug?: string;
	description?: string;
	/** `private` is the pre-1120 name for `invite` (old clients). */
	visibility?: CreateWholesaleCatalogRequestVisibilityEnum;
	autoApprove?: CreateWholesaleCatalogRequestAutoApproveEnum;
	minOrderCents?: number;
	requiresBusinessVerification?: boolean;
	coverImageUrl?: string | null;
	listed?: boolean;
	directoryCategories?: Array<string>;
	shipsFromRegion?: string;
	directoryBlurb?: string;
}
export enum CreateWholesaleCatalogRequestPriceVisibilityEnum {
	Approved = 'approved',
	Everyone = 'everyone'
}/**
*/
export enum CreateWholesaleCatalogRequestBackorderEnum {
	Allow = 'allow',
	No = 'no',
	Preorder = 'preorder'
}/**
*/
export enum CreateWholesaleCatalogRequestVisibilityEnum {
	Link = 'link',
	Private = 'private',
	Public = 'public',
	Invite = 'invite',
	PublicPricesPrivate = 'public_prices_private',
	PrivateDiscoverable = 'private_discoverable'
}/**
*/
export enum CreateWholesaleCatalogRequestAutoApproveEnum {
	All = 'all',
	Never = 'never',
	Verified = 'verified'
}
export function CreateWholesaleCatalogRequestFromJSON(json: any): CreateWholesaleCatalogRequest {
	return CreateWholesaleCatalogRequestFromJSONTyped(json, false);
}
export function CreateWholesaleCatalogRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWholesaleCatalogRequest {
	if (json == null) return json;
	return {
		'name': json['name'],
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
		'slug': json['slug'] ?? undefined,
		'description': json['description'] ?? undefined,
		'visibility': json['visibility'] ?? undefined,
		'autoApprove': json['autoApprove'] ?? undefined,
		'minOrderCents': json['minOrderCents'] ?? undefined,
		'requiresBusinessVerification': json['requiresBusinessVerification'] ?? undefined,
		'coverImageUrl': json['coverImageUrl'] ?? undefined,
		'listed': json['listed'] ?? undefined,
		'directoryCategories': json['directoryCategories'] ?? undefined,
		'shipsFromRegion': json['shipsFromRegion'] ?? undefined,
		'directoryBlurb': json['directoryBlurb'] ?? undefined,
	};
}
export function CreateWholesaleCatalogRequestToJSON(value?: CreateWholesaleCatalogRequest | null): any {
	if (value == null) return value;
	return {
		'name': value.name,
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
		'slug': value.slug,
		'description': value.description,
		'visibility': value.visibility,
		'autoApprove': value.autoApprove,
		'minOrderCents': value.minOrderCents,
		'requiresBusinessVerification': value.requiresBusinessVerification,
		'coverImageUrl': value.coverImageUrl,
		'listed': value.listed,
		'directoryCategories': value.directoryCategories,
		'shipsFromRegion': value.shipsFromRegion,
		'directoryBlurb': value.directoryBlurb,
	};
}
