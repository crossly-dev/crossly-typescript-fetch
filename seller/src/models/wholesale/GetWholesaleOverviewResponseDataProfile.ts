import { exists, mapValues } from '../../runtime.ts';
import {
  GetWholesaleOverviewResponseDataProfileBuyerRequirements,
  GetWholesaleOverviewResponseDataProfileBuyerRequirementsFromJSON,
  GetWholesaleOverviewResponseDataProfileBuyerRequirementsFromJSONTyped,
  GetWholesaleOverviewResponseDataProfileBuyerRequirementsToJSON,
} from './GetWholesaleOverviewResponseDataProfileBuyerRequirements.ts';
import {
  GetWholesaleOverviewResponseDataProfileInvoiceSettings,
  GetWholesaleOverviewResponseDataProfileInvoiceSettingsFromJSON,
  GetWholesaleOverviewResponseDataProfileInvoiceSettingsFromJSONTyped,
  GetWholesaleOverviewResponseDataProfileInvoiceSettingsToJSON,
} from './GetWholesaleOverviewResponseDataProfileInvoiceSettings.ts';
import {
  GetWholesaleOverviewResponseDataProfileInvoiceSettingsResolved,
  GetWholesaleOverviewResponseDataProfileInvoiceSettingsResolvedFromJSON,
  GetWholesaleOverviewResponseDataProfileInvoiceSettingsResolvedFromJSONTyped,
  GetWholesaleOverviewResponseDataProfileInvoiceSettingsResolvedToJSON,
} from './GetWholesaleOverviewResponseDataProfileInvoiceSettingsResolved.ts';
import {
  GetWholesaleOverviewResponseDataProfileShipsFrom,
  GetWholesaleOverviewResponseDataProfileShipsFromFromJSON,
  GetWholesaleOverviewResponseDataProfileShipsFromFromJSONTyped,
  GetWholesaleOverviewResponseDataProfileShipsFromToJSON,
} from './GetWholesaleOverviewResponseDataProfileShipsFrom.ts';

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
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'createdAt': (new Date(json['createdAt'])),
    'updatedAt': (new Date(json['updatedAt'])),
    'storefrontId': !exists(json, 'storefrontId') ? undefined : json['storefrontId'],
    'minOrderQuantity': !exists(json, 'minOrderQuantity') ? undefined : json['minOrderQuantity'],
    'sellerUserId': json['sellerUserId'],
    'contactEmail': !exists(json, 'contactEmail') ? undefined : json['contactEmail'],
    'minOrderCents': !exists(json, 'minOrderCents') ? undefined : json['minOrderCents'],
    'tagline': !exists(json, 'tagline') ? undefined : json['tagline'],
    'logoUrl': !exists(json, 'logoUrl') ? undefined : json['logoUrl'],
    'bannerUrl': !exists(json, 'bannerUrl') ? undefined : json['bannerUrl'],
    'returnPolicy': !exists(json, 'returnPolicy') ? undefined : json['returnPolicy'],
    'shippingPresetId': !exists(json, 'shippingPresetId') ? undefined : json['shippingPresetId'],
    'returnPresetId': !exists(json, 'returnPresetId') ? undefined : json['returnPresetId'],
    'paymentPresetId': !exists(json, 'paymentPresetId') ? undefined : json['paymentPresetId'],
    'requiresBusinessVerification': json['requiresBusinessVerification'],
    'directoryCategories': json['directoryCategories'],
    'shipsFromRegion': !exists(json, 'shipsFromRegion') ? undefined : json['shipsFromRegion'],
    'directoryBlurb': !exists(json, 'directoryBlurb') ? undefined : json['directoryBlurb'],
    'casePack': !exists(json, 'casePack') ? undefined : json['casePack'],
    'leadTimeDays': !exists(json, 'leadTimeDays') ? undefined : json['leadTimeDays'],
    'priceVisibility': !exists(json, 'priceVisibility') ? undefined : json['priceVisibility'],
    'maxPerOrder': !exists(json, 'maxPerOrder') ? undefined : json['maxPerOrder'],
    'backorder': !exists(json, 'backorder') ? undefined : json['backorder'],
    'companyName': !exists(json, 'companyName') ? undefined : json['companyName'],
    'shipsFrom': !exists(json, 'shipsFrom') ? undefined : GetWholesaleOverviewResponseDataProfileShipsFromFromJSON(json['shipsFrom']),
    'paymentTermsOffered': json['paymentTermsOffered'],
    'directoryListed': json['directoryListed'],
    'invoicingEnabled': json['invoicingEnabled'],
    'invoiceSettings': !exists(json, 'invoiceSettings') ? undefined : GetWholesaleOverviewResponseDataProfileInvoiceSettingsFromJSON(json['invoiceSettings']),
    'brandsCarried': json['brandsCarried'],
    'yearFounded': !exists(json, 'yearFounded') ? undefined : json['yearFounded'],
    'minFirstOrderCents': !exists(json, 'minFirstOrderCents') ? undefined : json['minFirstOrderCents'],
    'minReorderCents': !exists(json, 'minReorderCents') ? undefined : json['minReorderCents'],
    'buyerRequirements': !exists(json, 'buyerRequirements') ? undefined : GetWholesaleOverviewResponseDataProfileBuyerRequirementsFromJSON(json['buyerRequirements']),
    'tradeRewardsBps': !exists(json, 'tradeRewardsBps') ? undefined : json['tradeRewardsBps'],
    'acceptsFunding': json['acceptsFunding'],
    'saved': json['saved'],
    'legacyStoreless': json['legacyStoreless'],
    'invoiceSettingsResolved': GetWholesaleOverviewResponseDataProfileInvoiceSettingsResolvedFromJSON(json['invoiceSettingsResolved']),
  };
}

export function GetWholesaleOverviewResponseDataProfileToJSON(value?: GetWholesaleOverviewResponseDataProfile | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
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

