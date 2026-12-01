import { exists } from '../../runtime.ts';
export interface ListWholesaleCatalogsItem {
	itemCount: number;
	grantCount: number;
	pendingRequests: number;
	id: string;
	name: string;
	active: boolean;
	createdAt: Date;
	updatedAt: Date;
	description?: string | null;
	slug: string;
	storefrontId?: string | null;
	listedAt?: Date | null;
	minOrderQuantity?: number | null;
	sellerUserId: string;
	visibility: string;
	coverImageUrl?: string | null;
	minOrderCents?: number | null;
	listed: boolean;
	shippingPresetId?: string | null;
	returnPresetId?: string | null;
	paymentPresetId?: string | null;
	autoApprove: string;
	requiresBusinessVerification: boolean;
	directoryCategories: Array<string>;
	shipsFromRegion?: string | null;
	directoryBlurb?: string | null;
	boostedUntil?: Date | null;
	casePack?: number | null;
	leadTimeDays?: number | null;
	verifiedOnly?: boolean | null;
	priceVisibility?: string | null;
	maxPerOrder?: number | null;
	backorder?: string | null;
	restockEta?: string | null;
}
export function ListWholesaleCatalogsItemFromJSON(json: any): ListWholesaleCatalogsItem {
	return ListWholesaleCatalogsItemFromJSONTyped(json, false);
}
export function ListWholesaleCatalogsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWholesaleCatalogsItem {
	if (json == null) return json;
	return {
		'itemCount': json['itemCount'],
		'grantCount': json['grantCount'],
		'pendingRequests': json['pendingRequests'],
		'id': json['id'],
		'name': json['name'],
		'active': json['active'],
		'createdAt': (new Date(json['createdAt'])),
		'updatedAt': (new Date(json['updatedAt'])),
		'description': json['description'] ?? undefined,
		'slug': json['slug'],
		'storefrontId': json['storefrontId'] ?? undefined,
		'listedAt': !exists(json, 'listedAt') ? undefined : (json['listedAt'] === null ? null : new Date(json['listedAt'])),
		'minOrderQuantity': json['minOrderQuantity'] ?? undefined,
		'sellerUserId': json['sellerUserId'],
		'visibility': json['visibility'],
		'coverImageUrl': json['coverImageUrl'] ?? undefined,
		'minOrderCents': json['minOrderCents'] ?? undefined,
		'listed': json['listed'],
		'shippingPresetId': json['shippingPresetId'] ?? undefined,
		'returnPresetId': json['returnPresetId'] ?? undefined,
		'paymentPresetId': json['paymentPresetId'] ?? undefined,
		'autoApprove': json['autoApprove'],
		'requiresBusinessVerification': json['requiresBusinessVerification'],
		'directoryCategories': json['directoryCategories'],
		'shipsFromRegion': json['shipsFromRegion'] ?? undefined,
		'directoryBlurb': json['directoryBlurb'] ?? undefined,
		'boostedUntil': !exists(json, 'boostedUntil') ? undefined : (json['boostedUntil'] === null ? null : new Date(json['boostedUntil'])),
		'casePack': json['casePack'] ?? undefined,
		'leadTimeDays': json['leadTimeDays'] ?? undefined,
		'verifiedOnly': json['verifiedOnly'] ?? undefined,
		'priceVisibility': json['priceVisibility'] ?? undefined,
		'maxPerOrder': json['maxPerOrder'] ?? undefined,
		'backorder': json['backorder'] ?? undefined,
		'restockEta': json['restockEta'] ?? undefined,
	};
}
export function ListWholesaleCatalogsItemToJSON(value?: ListWholesaleCatalogsItem | null): any {
	if (value == null) return value;
	return {
		'itemCount': value.itemCount,
		'grantCount': value.grantCount,
		'pendingRequests': value.pendingRequests,
		'id': value.id,
		'name': value.name,
		'active': value.active,
		'createdAt': (value.createdAt.toISOString()),
		'updatedAt': (value.updatedAt.toISOString()),
		'description': value.description,
		'slug': value.slug,
		'storefrontId': value.storefrontId,
		'listedAt': value.listedAt === undefined ? undefined : (value.listedAt === null ? null : value.listedAt.toISOString()),
		'minOrderQuantity': value.minOrderQuantity,
		'sellerUserId': value.sellerUserId,
		'visibility': value.visibility,
		'coverImageUrl': value.coverImageUrl,
		'minOrderCents': value.minOrderCents,
		'listed': value.listed,
		'shippingPresetId': value.shippingPresetId,
		'returnPresetId': value.returnPresetId,
		'paymentPresetId': value.paymentPresetId,
		'autoApprove': value.autoApprove,
		'requiresBusinessVerification': value.requiresBusinessVerification,
		'directoryCategories': value.directoryCategories,
		'shipsFromRegion': value.shipsFromRegion,
		'directoryBlurb': value.directoryBlurb,
		'boostedUntil': value.boostedUntil === undefined ? undefined : (value.boostedUntil === null ? null : value.boostedUntil.toISOString()),
		'casePack': value.casePack,
		'leadTimeDays': value.leadTimeDays,
		'verifiedOnly': value.verifiedOnly,
		'priceVisibility': value.priceVisibility,
		'maxPerOrder': value.maxPerOrder,
		'backorder': value.backorder,
		'restockEta': value.restockEta,
	};
}
