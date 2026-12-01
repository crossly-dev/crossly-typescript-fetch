import { exists } from '../../runtime.ts';
import { GetWholesaleOverviewResponseDataProfileBuyerRequirements, GetWholesaleOverviewResponseDataProfileBuyerRequirementsFromJSON, GetWholesaleOverviewResponseDataProfileBuyerRequirementsToJSON } from './GetWholesaleOverviewResponseDataProfileBuyerRequirements.ts';
import { GetWholesaleOverviewResponseDataProfileInvoiceSettings, GetWholesaleOverviewResponseDataProfileInvoiceSettingsFromJSON, GetWholesaleOverviewResponseDataProfileInvoiceSettingsToJSON } from './GetWholesaleOverviewResponseDataProfileInvoiceSettings.ts';
import { GetWholesaleOverviewResponseDataProfileInvoiceSettingsResolved, GetWholesaleOverviewResponseDataProfileInvoiceSettingsResolvedFromJSON, GetWholesaleOverviewResponseDataProfileInvoiceSettingsResolvedToJSON } from './GetWholesaleOverviewResponseDataProfileInvoiceSettingsResolved.ts';
import { GetWholesaleOverviewResponseDataProfileShipsFrom, GetWholesaleOverviewResponseDataProfileShipsFromFromJSON, GetWholesaleOverviewResponseDataProfileShipsFromToJSON } from './GetWholesaleOverviewResponseDataProfileShipsFrom.ts';
export interface GetWholesaleOverviewResponseDataProfile {
	id: string;
	createdAt: Date;
	updatedAt: Date;
	storefrontId?: string | null;
	minOrderQuantity?: number | null;
	sellerUserId: string;
	contactEmail?: string | null;
	minOrderCents?: number | null;
	tagline?: string | null;
	logoUrl?: string | null;
	bannerUrl?: string | null;
	returnPolicy?: string | null;
	shippingPresetId?: string | null;
	returnPresetId?: string | null;
	paymentPresetId?: string | null;
	requiresBusinessVerification: boolean;
	directoryCategories: Array<string>;
	shipsFromRegion?: string | null;
	directoryBlurb?: string | null;
	casePack?: number | null;
	leadTimeDays?: number | null;
	priceVisibility?: string | null;
	maxPerOrder?: number | null;
	backorder?: string | null;
	companyName?: string | null;
	shipsFrom?: GetWholesaleOverviewResponseDataProfileShipsFrom | null;
	paymentTermsOffered: Array<string>;
	directoryListed: boolean;
	invoicingEnabled: boolean;
	invoiceSettings?: GetWholesaleOverviewResponseDataProfileInvoiceSettings | null;
	brandsCarried: Array<string>;
	yearFounded?: number | null;
	minFirstOrderCents?: number | null;
	minReorderCents?: number | null;
	buyerRequirements?: GetWholesaleOverviewResponseDataProfileBuyerRequirements | null;
	tradeRewardsBps?: number | null;
	acceptsFunding: boolean;
	saved: boolean;
	legacyStoreless: boolean;
	invoiceSettingsResolved: GetWholesaleOverviewResponseDataProfileInvoiceSettingsResolved;
}
export function GetWholesaleOverviewResponseDataProfileFromJSON(json: any): GetWholesaleOverviewResponseDataProfile {
	return GetWholesaleOverviewResponseDataProfileFromJSONTyped(json, false);
}
export function GetWholesaleOverviewResponseDataProfileFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWholesaleOverviewResponseDataProfile {
	if (json == null) return json;
	return {
		'id': json['id'],
		'createdAt': (new Date(json['createdAt'])),
		'updatedAt': (new Date(json['updatedAt'])),
		'storefrontId': json['storefrontId'] ?? undefined,
		'minOrderQuantity': json['minOrderQuantity'] ?? undefined,
		'sellerUserId': json['sellerUserId'],
		'contactEmail': json['contactEmail'] ?? undefined,
		'minOrderCents': json['minOrderCents'] ?? undefined,
		'tagline': json['tagline'] ?? undefined,
		'logoUrl': json['logoUrl'] ?? undefined,
		'bannerUrl': json['bannerUrl'] ?? undefined,
		'returnPolicy': json['returnPolicy'] ?? undefined,
		'shippingPresetId': json['shippingPresetId'] ?? undefined,
		'returnPresetId': json['returnPresetId'] ?? undefined,
		'paymentPresetId': json['paymentPresetId'] ?? undefined,
		'requiresBusinessVerification': json['requiresBusinessVerification'],
		'directoryCategories': json['directoryCategories'],
		'shipsFromRegion': json['shipsFromRegion'] ?? undefined,
		'directoryBlurb': json['directoryBlurb'] ?? undefined,
		'casePack': json['casePack'] ?? undefined,
		'leadTimeDays': json['leadTimeDays'] ?? undefined,
		'priceVisibility': json['priceVisibility'] ?? undefined,
		'maxPerOrder': json['maxPerOrder'] ?? undefined,
		'backorder': json['backorder'] ?? undefined,
		'companyName': json['companyName'] ?? undefined,
		'shipsFrom': !exists(json, 'shipsFrom') ? undefined : GetWholesaleOverviewResponseDataProfileShipsFromFromJSON(json['shipsFrom']),
		'paymentTermsOffered': json['paymentTermsOffered'],
		'directoryListed': json['directoryListed'],
		'invoicingEnabled': json['invoicingEnabled'],
		'invoiceSettings': !exists(json, 'invoiceSettings') ? undefined : GetWholesaleOverviewResponseDataProfileInvoiceSettingsFromJSON(json['invoiceSettings']),
		'brandsCarried': json['brandsCarried'],
		'yearFounded': json['yearFounded'] ?? undefined,
		'minFirstOrderCents': json['minFirstOrderCents'] ?? undefined,
		'minReorderCents': json['minReorderCents'] ?? undefined,
		'buyerRequirements': !exists(json, 'buyerRequirements') ? undefined : GetWholesaleOverviewResponseDataProfileBuyerRequirementsFromJSON(json['buyerRequirements']),
		'tradeRewardsBps': json['tradeRewardsBps'] ?? undefined,
		'acceptsFunding': json['acceptsFunding'],
		'saved': json['saved'],
		'legacyStoreless': json['legacyStoreless'],
		'invoiceSettingsResolved': GetWholesaleOverviewResponseDataProfileInvoiceSettingsResolvedFromJSON(json['invoiceSettingsResolved']),
	};
}
export function GetWholesaleOverviewResponseDataProfileToJSON(value?: GetWholesaleOverviewResponseDataProfile | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'createdAt': (value.createdAt.toISOString()),
		'updatedAt': (value.updatedAt.toISOString()),
		'storefrontId': value.storefrontId,
		'minOrderQuantity': value.minOrderQuantity,
		'sellerUserId': value.sellerUserId,
		'contactEmail': value.contactEmail,
		'minOrderCents': value.minOrderCents,
		'tagline': value.tagline,
		'logoUrl': value.logoUrl,
		'bannerUrl': value.bannerUrl,
		'returnPolicy': value.returnPolicy,
		'shippingPresetId': value.shippingPresetId,
		'returnPresetId': value.returnPresetId,
		'paymentPresetId': value.paymentPresetId,
		'requiresBusinessVerification': value.requiresBusinessVerification,
		'directoryCategories': value.directoryCategories,
		'shipsFromRegion': value.shipsFromRegion,
		'directoryBlurb': value.directoryBlurb,
		'casePack': value.casePack,
		'leadTimeDays': value.leadTimeDays,
		'priceVisibility': value.priceVisibility,
		'maxPerOrder': value.maxPerOrder,
		'backorder': value.backorder,
		'companyName': value.companyName,
		'shipsFrom': GetWholesaleOverviewResponseDataProfileShipsFromToJSON(value.shipsFrom),
		'paymentTermsOffered': value.paymentTermsOffered,
		'directoryListed': value.directoryListed,
		'invoicingEnabled': value.invoicingEnabled,
		'invoiceSettings': GetWholesaleOverviewResponseDataProfileInvoiceSettingsToJSON(value.invoiceSettings),
		'brandsCarried': value.brandsCarried,
		'yearFounded': value.yearFounded,
		'minFirstOrderCents': value.minFirstOrderCents,
		'minReorderCents': value.minReorderCents,
		'buyerRequirements': GetWholesaleOverviewResponseDataProfileBuyerRequirementsToJSON(value.buyerRequirements),
		'tradeRewardsBps': value.tradeRewardsBps,
		'acceptsFunding': value.acceptsFunding,
		'saved': value.saved,
		'legacyStoreless': value.legacyStoreless,
		'invoiceSettingsResolved': GetWholesaleOverviewResponseDataProfileInvoiceSettingsResolvedToJSON(value.invoiceSettingsResolved),
	};
}
