import { exists, mapValues } from '../../runtime.ts';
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
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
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
    'name': !exists(json, 'name') ? undefined : json['name'],
    'slug': !exists(json, 'slug') ? undefined : json['slug'],
    'description': !exists(json, 'description') ? undefined : json['description'],
    'autoApprove': !exists(json, 'autoApprove') ? undefined : json['autoApprove'],
    'requiresBusinessVerification': !exists(json, 'requiresBusinessVerification') ? undefined : json['requiresBusinessVerification'],
    'coverImageUrl': !exists(json, 'coverImageUrl') ? undefined : json['coverImageUrl'],
    'listed': !exists(json, 'listed') ? undefined : json['listed'],
    'directoryCategories': !exists(json, 'directoryCategories') ? undefined : json['directoryCategories'],
    'shipsFromRegion': !exists(json, 'shipsFromRegion') ? undefined : json['shipsFromRegion'],
    'directoryBlurb': !exists(json, 'directoryBlurb') ? undefined : json['directoryBlurb'],
    'active': !exists(json, 'active') ? undefined : json['active'],
    'minOrderCents': !exists(json, 'minOrderCents') ? undefined : json['minOrderCents'],
    'visibility': !exists(json, 'visibility') ? undefined : json['visibility'],
  };
}

export function UpdateWholesaleCatalogRequestToJSON(value?: UpdateWholesaleCatalogRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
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

