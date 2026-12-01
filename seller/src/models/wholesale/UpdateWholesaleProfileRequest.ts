import { exists } from '../../runtime.ts';
import { CreateStorefrontSitePreviewResponseDataTradeTermsShipsFrom, CreateStorefrontSitePreviewResponseDataTradeTermsShipsFromFromJSON, CreateStorefrontSitePreviewResponseDataTradeTermsShipsFromToJSON } from '../storefront/CreateStorefrontSitePreviewResponseDataTradeTermsShipsFrom.ts';
import { UpdateWholesaleProfileRequestBuyerRequirements, UpdateWholesaleProfileRequestBuyerRequirementsFromJSON, UpdateWholesaleProfileRequestBuyerRequirementsToJSON } from './UpdateWholesaleProfileRequestBuyerRequirements.ts';
import { UpdateWholesaleProfileRequestInvoiceSettings, UpdateWholesaleProfileRequestInvoiceSettingsFromJSON, UpdateWholesaleProfileRequestInvoiceSettingsToJSON } from './UpdateWholesaleProfileRequestInvoiceSettings.ts';
import { UpdateWholesaleProfileRequestPaymentTermsOfferedItem, UpdateWholesaleProfileRequestPaymentTermsOfferedItemFromJSON, UpdateWholesaleProfileRequestPaymentTermsOfferedItemToJSON } from './UpdateWholesaleProfileRequestPaymentTermsOfferedItem.ts';
export interface UpdateWholesaleProfileRequest {
	companyName?: string | null;
	tagline?: string | null;
	logoUrl?: string | null;
	bannerUrl?: string | null;
	contactEmail?: string | null;
	yearFounded?: number | null;
	brandsCarried?: Array<string>;
	shipsFrom?: CreateStorefrontSitePreviewResponseDataTradeTermsShipsFrom | null;
	/** Deprecated: derived from shipsFrom. Still accepted from old clients when no shipsFrom is sent. */
	shipsFromRegion?: string | null;
	leadTimeDays?: number | null;
	minOrderCents?: number | null;
	minFirstOrderCents?: number | null;
	minReorderCents?: number | null;
	/** 1123 — CBX rewards on trade orders, basis points of the order total (0–2000); null = no trade rewards. */
	tradeRewardsBps?: number | null;
	minOrderQuantity?: number | null;
	casePack?: number | null;
	maxPerOrder?: number | null;
	backorder?: UpdateWholesaleProfileRequestBackorderEnum;
	priceVisibility?: UpdateWholesaleProfileRequestPriceVisibilityEnum;
	returnPresetId?: string | null;
	paymentPresetId?: string | null;
	shippingPresetId?: string | null;
	/** Deprecated: superseded by the payment preset. */
	paymentTermsOffered?: Array<UpdateWholesaleProfileRequestPaymentTermsOfferedItem>;
	/** Deprecated: saved into this store's "Wholesale returns" return preset. */
	returnPolicy?: string | null;
	invoicingEnabled?: boolean;
	invoiceSettings?: UpdateWholesaleProfileRequestInvoiceSettings;
	directoryListed?: boolean;
	directoryCategories?: Array<string>;
	directoryBlurb?: string | null;
	requiresBusinessVerification?: boolean;
	buyerRequirements?: UpdateWholesaleProfileRequestBuyerRequirements | null;
	/** 1131: accept Crossly Funding — buyers can pay with their funding line (docs/FUNDING.md §4.A3). */
	acceptsFunding?: boolean;
}
export enum UpdateWholesaleProfileRequestBackorderEnum {
	Allow = 'allow',
	No = 'no',
	Preorder = 'preorder'
}/**
*/
export enum UpdateWholesaleProfileRequestPriceVisibilityEnum {
	Approved = 'approved',
	Everyone = 'everyone'
}
export function UpdateWholesaleProfileRequestFromJSON(json: any): UpdateWholesaleProfileRequest {
	return UpdateWholesaleProfileRequestFromJSONTyped(json, false);
}
export function UpdateWholesaleProfileRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWholesaleProfileRequest {
	if (json == null) return json;
	return {
		'companyName': json['companyName'] ?? undefined,
		'tagline': json['tagline'] ?? undefined,
		'logoUrl': json['logoUrl'] ?? undefined,
		'bannerUrl': json['bannerUrl'] ?? undefined,
		'contactEmail': json['contactEmail'] ?? undefined,
		'yearFounded': json['yearFounded'] ?? undefined,
		'brandsCarried': json['brandsCarried'] ?? undefined,
		'shipsFrom': !exists(json, 'shipsFrom') ? undefined : CreateStorefrontSitePreviewResponseDataTradeTermsShipsFromFromJSON(json['shipsFrom']),
		'shipsFromRegion': json['shipsFromRegion'] ?? undefined,
		'leadTimeDays': json['leadTimeDays'] ?? undefined,
		'minOrderCents': json['minOrderCents'] ?? undefined,
		'minFirstOrderCents': json['minFirstOrderCents'] ?? undefined,
		'minReorderCents': json['minReorderCents'] ?? undefined,
		'tradeRewardsBps': json['tradeRewardsBps'] ?? undefined,
		'minOrderQuantity': json['minOrderQuantity'] ?? undefined,
		'casePack': json['casePack'] ?? undefined,
		'maxPerOrder': json['maxPerOrder'] ?? undefined,
		'backorder': json['backorder'] ?? undefined,
		'priceVisibility': json['priceVisibility'] ?? undefined,
		'returnPresetId': json['returnPresetId'] ?? undefined,
		'paymentPresetId': json['paymentPresetId'] ?? undefined,
		'shippingPresetId': json['shippingPresetId'] ?? undefined,
		'paymentTermsOffered': !exists(json, 'paymentTermsOffered') ? undefined : ((json['paymentTermsOffered'] as Array<any>).map(UpdateWholesaleProfileRequestPaymentTermsOfferedItemFromJSON)),
		'returnPolicy': json['returnPolicy'] ?? undefined,
		'invoicingEnabled': json['invoicingEnabled'] ?? undefined,
		'invoiceSettings': !exists(json, 'invoiceSettings') ? undefined : UpdateWholesaleProfileRequestInvoiceSettingsFromJSON(json['invoiceSettings']),
		'directoryListed': json['directoryListed'] ?? undefined,
		'directoryCategories': json['directoryCategories'] ?? undefined,
		'directoryBlurb': json['directoryBlurb'] ?? undefined,
		'requiresBusinessVerification': json['requiresBusinessVerification'] ?? undefined,
		'buyerRequirements': !exists(json, 'buyerRequirements') ? undefined : UpdateWholesaleProfileRequestBuyerRequirementsFromJSON(json['buyerRequirements']),
		'acceptsFunding': json['acceptsFunding'] ?? undefined,
	};
}
export function UpdateWholesaleProfileRequestToJSON(value?: UpdateWholesaleProfileRequest | null): any {
	if (value == null) return value;
	return {
		'companyName': value.companyName,
		'tagline': value.tagline,
		'logoUrl': value.logoUrl,
		'bannerUrl': value.bannerUrl,
		'contactEmail': value.contactEmail,
		'yearFounded': value.yearFounded,
		'brandsCarried': value.brandsCarried,
		'shipsFrom': CreateStorefrontSitePreviewResponseDataTradeTermsShipsFromToJSON(value.shipsFrom),
		'shipsFromRegion': value.shipsFromRegion,
		'leadTimeDays': value.leadTimeDays,
		'minOrderCents': value.minOrderCents,
		'minFirstOrderCents': value.minFirstOrderCents,
		'minReorderCents': value.minReorderCents,
		'tradeRewardsBps': value.tradeRewardsBps,
		'minOrderQuantity': value.minOrderQuantity,
		'casePack': value.casePack,
		'maxPerOrder': value.maxPerOrder,
		'backorder': value.backorder,
		'priceVisibility': value.priceVisibility,
		'returnPresetId': value.returnPresetId,
		'paymentPresetId': value.paymentPresetId,
		'shippingPresetId': value.shippingPresetId,
		'paymentTermsOffered': value.paymentTermsOffered === undefined ? undefined : ((value.paymentTermsOffered as Array<any>).map(UpdateWholesaleProfileRequestPaymentTermsOfferedItemToJSON)),
		'returnPolicy': value.returnPolicy,
		'invoicingEnabled': value.invoicingEnabled,
		'invoiceSettings': UpdateWholesaleProfileRequestInvoiceSettingsToJSON(value.invoiceSettings),
		'directoryListed': value.directoryListed,
		'directoryCategories': value.directoryCategories,
		'directoryBlurb': value.directoryBlurb,
		'requiresBusinessVerification': value.requiresBusinessVerification,
		'buyerRequirements': UpdateWholesaleProfileRequestBuyerRequirementsToJSON(value.buyerRequirements),
		'acceptsFunding': value.acceptsFunding,
	};
}
