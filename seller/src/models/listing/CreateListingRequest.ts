import { exists, mapValues } from '../../runtime.ts';
import {
  CreateListingRequestPolicies,
  CreateListingRequestPoliciesFromJSON,
  CreateListingRequestPoliciesFromJSONTyped,
  CreateListingRequestPoliciesToJSON,
} from './CreateListingRequestPolicies.ts';
import {
  CreateListingRequestSupplier,
  CreateListingRequestSupplierFromJSON,
  CreateListingRequestSupplierFromJSONTyped,
  CreateListingRequestSupplierToJSON,
} from './CreateListingRequestSupplier.ts';

export interface CreateListingRequest {
  /**
   * Platforms to crosspost to. Each entry gets a dispatched job.
   */
  platforms: Array<string>;
  /**
   * Listing data — merged with any inventory-item defaults.
   */
  data: { [key: string]: any; };
  /**
   * The caller's own id for this listing (its SKU / product id). A repeat with
   * the same reference returns the listing already made (200, `existing: true`)
   * instead of creating a second one. Scoped to the calling app.
   */
  clientReferenceId?: string;
  packageWeightAndSize?: any | null;
  listingPolicies?: any | null;
  shippingDetails?: any | null;
  dispatchTimeMax?: any | null;
  shippingPackageDetails?: any | null;
  policies?: CreateListingRequestPolicies;
  /**
   * A canonical category id (GET /v1/categories/search).
   */
  categoryId?: string;
  /**
   * Aspect name -> value or values (GET /v1/categories/:id/aspects).
   */
  itemSpecifics?: { [key: string]: any; };
  /**
   * Refuse (422) instead of warn when a required aspect is missing.
   */
  strictItemSpecifics?: boolean;
  condition?: CreateListingRequestConditionEnum;
  brand?: string;
  /**
   * Per-marketplace overrides, e.g. { ebay: { conditionId: '3000' }, poshmark: { brand: 'Nike' } }; `photos`
   * ({ ids: [<photo url>] }) is that marketplace's photo subset and order.
   */
  overrides?: { [key: string]: any; };
  supplier?: CreateListingRequestSupplier;
  aiMediaUrls?: Array<string>;
  /**
   * The seller's own "this listing uses AI images/video" declaration.
   */
  aiMediaDeclared?: boolean;
  inventoryItemId?: string;
  /**
   * Create the inventory item behind this listing from its own fields.
   * 
   * Without an item there is no quantity to decrement on a sale, no cost
   * basis, no aging, and the listing is invisible to every inventory
   * analytic — an agent bulk-creating a catalogue would produce a shelf that
   * reports as empty. Ignored when `inventoryItemId` is supplied.
   */
  createInventoryItem?: boolean;
  /**
   * Physical units on the shelf. Defaults to the listing's `quantity`,
   * then 1. Distinct from the advertised quantity when a listing consumes
   * several units per sale.
   */
  inventoryItemQuantity?: number;
  /**
   * Units of the item consumed per sale of this listing.
   */
  compositionQuantity?: number;
  /**
   * Crossly only: the store to publish into (default store when omitted); 422 storefront_requirements_missing if it is not set up.
   */
  storefrontId?: string;
  /**
   * Per-listing automation overrides (see migration 0098). Force-include
   * or exempt this listing from specific rules / workflow chains.
   */
  automationAssignedRuleIds?: Array<string>;
  automationBlockedRuleIds?: Array<string>;
  automationAssignedChainIds?: Array<string>;
  automationBlockedChainIds?: Array<string>;
  /**
   * Per-listing workflow overrides (docs/WORKFLOWS.md §10): force-include / exempt this listing.
   */
  workflowAssignedIds?: Array<string>;
  workflowBlockedIds?: Array<string>;
}

export enum CreateListingRequestConditionEnum {
  New = 'new',
  Good = 'good',
  LikeNew = 'like_new',
  Fair = 'fair',
  Poor = 'poor',
  Refurbished = 'refurbished'
}

export function CreateListingRequestFromJSON(json: any): CreateListingRequest {
  return CreateListingRequestFromJSONTyped(json, false);
}

export function CreateListingRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'platforms': json['platforms'],
    'data': json['data'],
    'clientReferenceId': !exists(json, 'clientReferenceId') ? undefined : json['clientReferenceId'],
    'packageWeightAndSize': !exists(json, 'packageWeightAndSize') ? undefined : json['packageWeightAndSize'],
    'listingPolicies': !exists(json, 'listingPolicies') ? undefined : json['listingPolicies'],
    'shippingDetails': !exists(json, 'shippingDetails') ? undefined : json['shippingDetails'],
    'dispatchTimeMax': !exists(json, 'dispatchTimeMax') ? undefined : json['dispatchTimeMax'],
    'shippingPackageDetails': !exists(json, 'shippingPackageDetails') ? undefined : json['shippingPackageDetails'],
    'policies': !exists(json, 'policies') ? undefined : CreateListingRequestPoliciesFromJSON(json['policies']),
    'categoryId': !exists(json, 'categoryId') ? undefined : json['categoryId'],
    'itemSpecifics': !exists(json, 'itemSpecifics') ? undefined : json['itemSpecifics'],
    'strictItemSpecifics': !exists(json, 'strictItemSpecifics') ? undefined : json['strictItemSpecifics'],
    'condition': !exists(json, 'condition') ? undefined : json['condition'],
    'brand': !exists(json, 'brand') ? undefined : json['brand'],
    'overrides': !exists(json, 'overrides') ? undefined : json['overrides'],
    'supplier': !exists(json, 'supplier') ? undefined : CreateListingRequestSupplierFromJSON(json['supplier']),
    'aiMediaUrls': !exists(json, 'aiMediaUrls') ? undefined : json['aiMediaUrls'],
    'aiMediaDeclared': !exists(json, 'aiMediaDeclared') ? undefined : json['aiMediaDeclared'],
    'inventoryItemId': !exists(json, 'inventoryItemId') ? undefined : json['inventoryItemId'],
    'createInventoryItem': !exists(json, 'createInventoryItem') ? undefined : json['createInventoryItem'],
    'inventoryItemQuantity': !exists(json, 'inventoryItemQuantity') ? undefined : json['inventoryItemQuantity'],
    'compositionQuantity': !exists(json, 'compositionQuantity') ? undefined : json['compositionQuantity'],
    'storefrontId': !exists(json, 'storefrontId') ? undefined : json['storefrontId'],
    'automationAssignedRuleIds': !exists(json, 'automationAssignedRuleIds') ? undefined : json['automationAssignedRuleIds'],
    'automationBlockedRuleIds': !exists(json, 'automationBlockedRuleIds') ? undefined : json['automationBlockedRuleIds'],
    'automationAssignedChainIds': !exists(json, 'automationAssignedChainIds') ? undefined : json['automationAssignedChainIds'],
    'automationBlockedChainIds': !exists(json, 'automationBlockedChainIds') ? undefined : json['automationBlockedChainIds'],
    'workflowAssignedIds': !exists(json, 'workflowAssignedIds') ? undefined : json['workflowAssignedIds'],
    'workflowBlockedIds': !exists(json, 'workflowBlockedIds') ? undefined : json['workflowBlockedIds'],
  };
}

export function CreateListingRequestToJSON(value?: CreateListingRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'platforms': value.platforms,
    'data': value.data,
    'clientReferenceId': value.clientReferenceId,
    'packageWeightAndSize': value.packageWeightAndSize,
    'listingPolicies': value.listingPolicies,
    'shippingDetails': value.shippingDetails,
    'dispatchTimeMax': value.dispatchTimeMax,
    'shippingPackageDetails': value.shippingPackageDetails,
    'policies': CreateListingRequestPoliciesToJSON(value.policies),
    'categoryId': value.categoryId,
    'itemSpecifics': value.itemSpecifics,
    'strictItemSpecifics': value.strictItemSpecifics,
    'condition': value.condition,
    'brand': value.brand,
    'overrides': value.overrides,
    'supplier': CreateListingRequestSupplierToJSON(value.supplier),
    'aiMediaUrls': value.aiMediaUrls,
    'aiMediaDeclared': value.aiMediaDeclared,
    'inventoryItemId': value.inventoryItemId,
    'createInventoryItem': value.createInventoryItem,
    'inventoryItemQuantity': value.inventoryItemQuantity,
    'compositionQuantity': value.compositionQuantity,
    'storefrontId': value.storefrontId,
    'automationAssignedRuleIds': value.automationAssignedRuleIds,
    'automationBlockedRuleIds': value.automationBlockedRuleIds,
    'automationAssignedChainIds': value.automationAssignedChainIds,
    'automationBlockedChainIds': value.automationBlockedChainIds,
    'workflowAssignedIds': value.workflowAssignedIds,
    'workflowBlockedIds': value.workflowBlockedIds,
  };
}

