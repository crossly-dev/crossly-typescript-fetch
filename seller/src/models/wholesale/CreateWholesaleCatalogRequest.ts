import { exists, mapValues } from '../../runtime.ts';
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
  /**
   * `private` is the pre-1120 name for `invite` (old clients).
   */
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
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': json['name'],
    'minOrderQuantity': !exists(json, 'minOrderQuantity') ? undefined : json['minOrderQuantity'],
    'casePack': !exists(json, 'casePack') ? undefined : json['casePack'],
    'restockEta': !exists(json, 'restockEta') ? undefined : json['restockEta'],
    'leadTimeDays': !exists(json, 'leadTimeDays') ? undefined : json['leadTimeDays'],
    'verifiedOnly': !exists(json, 'verifiedOnly') ? undefined : json['verifiedOnly'],
    'priceVisibility': !exists(json, 'priceVisibility') ? undefined : json['priceVisibility'],
    'returnPresetId': !exists(json, 'returnPresetId') ? undefined : json['returnPresetId'],
    'paymentPresetId': !exists(json, 'paymentPresetId') ? undefined : json['paymentPresetId'],
    'shippingPresetId': !exists(json, 'shippingPresetId') ? undefined : json['shippingPresetId'],
    'maxPerOrder': !exists(json, 'maxPerOrder') ? undefined : json['maxPerOrder'],
    'backorder': !exists(json, 'backorder') ? undefined : json['backorder'],
    'slug': !exists(json, 'slug') ? undefined : json['slug'],
    'description': !exists(json, 'description') ? undefined : json['description'],
    'visibility': !exists(json, 'visibility') ? undefined : json['visibility'],
    'autoApprove': !exists(json, 'autoApprove') ? undefined : json['autoApprove'],
    'minOrderCents': !exists(json, 'minOrderCents') ? undefined : json['minOrderCents'],
    'requiresBusinessVerification': !exists(json, 'requiresBusinessVerification') ? undefined : json['requiresBusinessVerification'],
    'coverImageUrl': !exists(json, 'coverImageUrl') ? undefined : json['coverImageUrl'],
    'listed': !exists(json, 'listed') ? undefined : json['listed'],
    'directoryCategories': !exists(json, 'directoryCategories') ? undefined : json['directoryCategories'],
    'shipsFromRegion': !exists(json, 'shipsFromRegion') ? undefined : json['shipsFromRegion'],
    'directoryBlurb': !exists(json, 'directoryBlurb') ? undefined : json['directoryBlurb'],
  };
}

export function CreateWholesaleCatalogRequestToJSON(value?: CreateWholesaleCatalogRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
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

