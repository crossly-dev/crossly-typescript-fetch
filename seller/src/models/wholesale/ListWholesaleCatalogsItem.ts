import { exists, mapValues } from '../../runtime.ts';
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
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'itemCount': json['itemCount'],
    'grantCount': json['grantCount'],
    'pendingRequests': json['pendingRequests'],
    'id': json['id'],
    'name': json['name'],
    'active': json['active'],
    'createdAt': (new Date(json['createdAt'])),
    'updatedAt': (new Date(json['updatedAt'])),
    'description': !exists(json, 'description') ? undefined : json['description'],
    'slug': json['slug'],
    'storefrontId': !exists(json, 'storefrontId') ? undefined : json['storefrontId'],
    'listedAt': !exists(json, 'listedAt') ? undefined : (json['listedAt'] === null ? null : new Date(json['listedAt'])),
    'minOrderQuantity': !exists(json, 'minOrderQuantity') ? undefined : json['minOrderQuantity'],
    'sellerUserId': json['sellerUserId'],
    'visibility': json['visibility'],
    'coverImageUrl': !exists(json, 'coverImageUrl') ? undefined : json['coverImageUrl'],
    'minOrderCents': !exists(json, 'minOrderCents') ? undefined : json['minOrderCents'],
    'listed': json['listed'],
    'shippingPresetId': !exists(json, 'shippingPresetId') ? undefined : json['shippingPresetId'],
    'returnPresetId': !exists(json, 'returnPresetId') ? undefined : json['returnPresetId'],
    'paymentPresetId': !exists(json, 'paymentPresetId') ? undefined : json['paymentPresetId'],
    'autoApprove': json['autoApprove'],
    'requiresBusinessVerification': json['requiresBusinessVerification'],
    'directoryCategories': json['directoryCategories'],
    'shipsFromRegion': !exists(json, 'shipsFromRegion') ? undefined : json['shipsFromRegion'],
    'directoryBlurb': !exists(json, 'directoryBlurb') ? undefined : json['directoryBlurb'],
    'boostedUntil': !exists(json, 'boostedUntil') ? undefined : (json['boostedUntil'] === null ? null : new Date(json['boostedUntil'])),
    'casePack': !exists(json, 'casePack') ? undefined : json['casePack'],
    'leadTimeDays': !exists(json, 'leadTimeDays') ? undefined : json['leadTimeDays'],
    'verifiedOnly': !exists(json, 'verifiedOnly') ? undefined : json['verifiedOnly'],
    'priceVisibility': !exists(json, 'priceVisibility') ? undefined : json['priceVisibility'],
    'maxPerOrder': !exists(json, 'maxPerOrder') ? undefined : json['maxPerOrder'],
    'backorder': !exists(json, 'backorder') ? undefined : json['backorder'],
    'restockEta': !exists(json, 'restockEta') ? undefined : json['restockEta'],
  };
}

export function ListWholesaleCatalogsItemToJSON(value?: ListWholesaleCatalogsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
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

