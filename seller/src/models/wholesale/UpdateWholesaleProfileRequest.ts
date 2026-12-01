import { exists, mapValues } from '../../runtime.ts';
import {
  CreateStorefrontSitePreviewResponseDataTradeTermsShipsFrom,
  CreateStorefrontSitePreviewResponseDataTradeTermsShipsFromFromJSON,
  CreateStorefrontSitePreviewResponseDataTradeTermsShipsFromFromJSONTyped,
  CreateStorefrontSitePreviewResponseDataTradeTermsShipsFromToJSON,
} from '../storefront/CreateStorefrontSitePreviewResponseDataTradeTermsShipsFrom.ts';
import {
  UpdateWholesaleProfileRequestBuyerRequirements,
  UpdateWholesaleProfileRequestBuyerRequirementsFromJSON,
  UpdateWholesaleProfileRequestBuyerRequirementsFromJSONTyped,
  UpdateWholesaleProfileRequestBuyerRequirementsToJSON,
} from './UpdateWholesaleProfileRequestBuyerRequirements.ts';
import {
  UpdateWholesaleProfileRequestInvoiceSettings,
  UpdateWholesaleProfileRequestInvoiceSettingsFromJSON,
  UpdateWholesaleProfileRequestInvoiceSettingsFromJSONTyped,
  UpdateWholesaleProfileRequestInvoiceSettingsToJSON,
} from './UpdateWholesaleProfileRequestInvoiceSettings.ts';
import {
  UpdateWholesaleProfileRequestPaymentTermsOfferedItem,
  UpdateWholesaleProfileRequestPaymentTermsOfferedItemFromJSON,
  UpdateWholesaleProfileRequestPaymentTermsOfferedItemFromJSONTyped,
  UpdateWholesaleProfileRequestPaymentTermsOfferedItemToJSON,
} from './UpdateWholesaleProfileRequestPaymentTermsOfferedItem.ts';

export interface UpdateWholesaleProfileRequest {
  companyName?: string | null;
  tagline?: string | null;
  logoUrl?: string | null;
  bannerUrl?: string | null;
  contactEmail?: string | null;
  yearFounded?: number | null;
  brandsCarried?: Array<string>;
  shipsFrom?: CreateStorefrontSitePreviewResponseDataTradeTermsShipsFrom | null;
  /**
   * Deprecated: derived from shipsFrom. Still accepted from old clients when no shipsFrom is sent.
   */
  shipsFromRegion?: string | null;
  leadTimeDays?: number | null;
  minOrderCents?: number | null;
  minFirstOrderCents?: number | null;
  minReorderCents?: number | null;
  /**
   * 1123 — CBX rewards on trade orders, basis points of the order total (0–2000); null = no trade rewards.
   */
  tradeRewardsBps?: number | null;
  minOrderQuantity?: number | null;
  casePack?: number | null;
  maxPerOrder?: number | null;
  backorder?: UpdateWholesaleProfileRequestBackorderEnum;
  priceVisibility?: UpdateWholesaleProfileRequestPriceVisibilityEnum;
  returnPresetId?: string | null;
  paymentPresetId?: string | null;
  shippingPresetId?: string | null;
  /**
   * Deprecated: superseded by the payment preset.
   */
  paymentTermsOffered?: Array<UpdateWholesaleProfileRequestPaymentTermsOfferedItem>;
  /**
   * Deprecated: saved into this store's "Wholesale returns" return preset.
   */
  returnPolicy?: string | null;
  invoicingEnabled?: boolean;
  invoiceSettings?: UpdateWholesaleProfileRequestInvoiceSettings;
  directoryListed?: boolean;
  directoryCategories?: Array<string>;
  directoryBlurb?: string | null;
  requiresBusinessVerification?: boolean;
  buyerRequirements?: UpdateWholesaleProfileRequestBuyerRequirements | null;
  /**
   * 1131: accept Crossly Funding — buyers can pay with their funding line (docs/FUNDING.md §4.A3).
   */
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
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'companyName': !exists(json, 'companyName') ? undefined : json['companyName'],
    'tagline': !exists(json, 'tagline') ? undefined : json['tagline'],
    'logoUrl': !exists(json, 'logoUrl') ? undefined : json['logoUrl'],
    'bannerUrl': !exists(json, 'bannerUrl') ? undefined : json['bannerUrl'],
    'contactEmail': !exists(json, 'contactEmail') ? undefined : json['contactEmail'],
    'yearFounded': !exists(json, 'yearFounded') ? undefined : json['yearFounded'],
    'brandsCarried': !exists(json, 'brandsCarried') ? undefined : json['brandsCarried'],
    'shipsFrom': !exists(json, 'shipsFrom') ? undefined : CreateStorefrontSitePreviewResponseDataTradeTermsShipsFromFromJSON(json['shipsFrom']),
    'shipsFromRegion': !exists(json, 'shipsFromRegion') ? undefined : json['shipsFromRegion'],
    'leadTimeDays': !exists(json, 'leadTimeDays') ? undefined : json['leadTimeDays'],
    'minOrderCents': !exists(json, 'minOrderCents') ? undefined : json['minOrderCents'],
    'minFirstOrderCents': !exists(json, 'minFirstOrderCents') ? undefined : json['minFirstOrderCents'],
    'minReorderCents': !exists(json, 'minReorderCents') ? undefined : json['minReorderCents'],
    'tradeRewardsBps': !exists(json, 'tradeRewardsBps') ? undefined : json['tradeRewardsBps'],
    'minOrderQuantity': !exists(json, 'minOrderQuantity') ? undefined : json['minOrderQuantity'],
    'casePack': !exists(json, 'casePack') ? undefined : json['casePack'],
    'maxPerOrder': !exists(json, 'maxPerOrder') ? undefined : json['maxPerOrder'],
    'backorder': !exists(json, 'backorder') ? undefined : json['backorder'],
    'priceVisibility': !exists(json, 'priceVisibility') ? undefined : json['priceVisibility'],
    'returnPresetId': !exists(json, 'returnPresetId') ? undefined : json['returnPresetId'],
    'paymentPresetId': !exists(json, 'paymentPresetId') ? undefined : json['paymentPresetId'],
    'shippingPresetId': !exists(json, 'shippingPresetId') ? undefined : json['shippingPresetId'],
    'paymentTermsOffered': !exists(json, 'paymentTermsOffered') ? undefined : ((json['paymentTermsOffered'] as Array<any>).map(UpdateWholesaleProfileRequestPaymentTermsOfferedItemFromJSON)),
    'returnPolicy': !exists(json, 'returnPolicy') ? undefined : json['returnPolicy'],
    'invoicingEnabled': !exists(json, 'invoicingEnabled') ? undefined : json['invoicingEnabled'],
    'invoiceSettings': !exists(json, 'invoiceSettings') ? undefined : UpdateWholesaleProfileRequestInvoiceSettingsFromJSON(json['invoiceSettings']),
    'directoryListed': !exists(json, 'directoryListed') ? undefined : json['directoryListed'],
    'directoryCategories': !exists(json, 'directoryCategories') ? undefined : json['directoryCategories'],
    'directoryBlurb': !exists(json, 'directoryBlurb') ? undefined : json['directoryBlurb'],
    'requiresBusinessVerification': !exists(json, 'requiresBusinessVerification') ? undefined : json['requiresBusinessVerification'],
    'buyerRequirements': !exists(json, 'buyerRequirements') ? undefined : UpdateWholesaleProfileRequestBuyerRequirementsFromJSON(json['buyerRequirements']),
    'acceptsFunding': !exists(json, 'acceptsFunding') ? undefined : json['acceptsFunding'],
  };
}

export function UpdateWholesaleProfileRequestToJSON(value?: UpdateWholesaleProfileRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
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

