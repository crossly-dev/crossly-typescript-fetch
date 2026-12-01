import { exists, mapValues } from '../../runtime.ts';
import {
  UpdateListingRequestOverridesValueValue,
  UpdateListingRequestOverridesValueValueFromJSON,
  UpdateListingRequestOverridesValueValueFromJSONTyped,
  UpdateListingRequestOverridesValueValueToJSON,
} from './UpdateListingRequestOverridesValueValue.ts';
import {
  UpdateListingRequestPolicies,
  UpdateListingRequestPoliciesFromJSON,
  UpdateListingRequestPoliciesFromJSONTyped,
  UpdateListingRequestPoliciesToJSON,
} from './UpdateListingRequestPolicies.ts';

export interface UpdateListingRequest {
  changes?: { [key: string]: any; };
  aiMediaUrls?: Array<string>;
  aiMediaDeclared?: boolean;
  platforms?: Array<string>;
  storefrontId?: string;
  automationAssignedRuleIds?: Array<string>;
  automationBlockedRuleIds?: Array<string>;
  automationAssignedChainIds?: Array<string>;
  automationBlockedChainIds?: Array<string>;
  workflowAssignedIds?: Array<string>;
  workflowBlockedIds?: Array<string>;
  categoryId?: string;
  itemSpecifics?: { [key: string]: any; };
  strictItemSpecifics?: boolean;
  condition?: UpdateListingRequestConditionEnum;
  brand?: string;
  overrides?: { [key: string]: { [key: string]: UpdateListingRequestOverridesValueValue; }; };
  policies?: UpdateListingRequestPolicies;
  packageWeightAndSize?: any | null;
  listingPolicies?: any | null;
  shippingDetails?: any | null;
  dispatchTimeMax?: any | null;
  shippingPackageDetails?: any | null;
  data?: { [key: string]: any; };
}

export enum UpdateListingRequestConditionEnum {
  New = 'new',
  LikeNew = 'like_new',
  Good = 'good',
  Fair = 'fair',
  Poor = 'poor',
  Refurbished = 'refurbished'
}

export function UpdateListingRequestFromJSON(json: any): UpdateListingRequest {
  return UpdateListingRequestFromJSONTyped(json, false);
}

export function UpdateListingRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateListingRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'changes': !exists(json, 'changes') ? undefined : json['changes'],
    'aiMediaUrls': !exists(json, 'aiMediaUrls') ? undefined : json['aiMediaUrls'],
    'aiMediaDeclared': !exists(json, 'aiMediaDeclared') ? undefined : json['aiMediaDeclared'],
    'platforms': !exists(json, 'platforms') ? undefined : json['platforms'],
    'storefrontId': !exists(json, 'storefrontId') ? undefined : json['storefrontId'],
    'automationAssignedRuleIds': !exists(json, 'automationAssignedRuleIds') ? undefined : json['automationAssignedRuleIds'],
    'automationBlockedRuleIds': !exists(json, 'automationBlockedRuleIds') ? undefined : json['automationBlockedRuleIds'],
    'automationAssignedChainIds': !exists(json, 'automationAssignedChainIds') ? undefined : json['automationAssignedChainIds'],
    'automationBlockedChainIds': !exists(json, 'automationBlockedChainIds') ? undefined : json['automationBlockedChainIds'],
    'workflowAssignedIds': !exists(json, 'workflowAssignedIds') ? undefined : json['workflowAssignedIds'],
    'workflowBlockedIds': !exists(json, 'workflowBlockedIds') ? undefined : json['workflowBlockedIds'],
    'categoryId': !exists(json, 'categoryId') ? undefined : json['categoryId'],
    'itemSpecifics': !exists(json, 'itemSpecifics') ? undefined : json['itemSpecifics'],
    'strictItemSpecifics': !exists(json, 'strictItemSpecifics') ? undefined : json['strictItemSpecifics'],
    'condition': !exists(json, 'condition') ? undefined : json['condition'],
    'brand': !exists(json, 'brand') ? undefined : json['brand'],
    'overrides': !exists(json, 'overrides') ? undefined : json['overrides'],
    'policies': !exists(json, 'policies') ? undefined : UpdateListingRequestPoliciesFromJSON(json['policies']),
    'packageWeightAndSize': !exists(json, 'packageWeightAndSize') ? undefined : json['packageWeightAndSize'],
    'listingPolicies': !exists(json, 'listingPolicies') ? undefined : json['listingPolicies'],
    'shippingDetails': !exists(json, 'shippingDetails') ? undefined : json['shippingDetails'],
    'dispatchTimeMax': !exists(json, 'dispatchTimeMax') ? undefined : json['dispatchTimeMax'],
    'shippingPackageDetails': !exists(json, 'shippingPackageDetails') ? undefined : json['shippingPackageDetails'],
    'data': !exists(json, 'data') ? undefined : json['data'],
  };
}

export function UpdateListingRequestToJSON(value?: UpdateListingRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'changes': value.changes,
    'aiMediaUrls': value.aiMediaUrls,
    'aiMediaDeclared': value.aiMediaDeclared,
    'platforms': value.platforms,
    'storefrontId': value.storefrontId,
    'automationAssignedRuleIds': value.automationAssignedRuleIds,
    'automationBlockedRuleIds': value.automationBlockedRuleIds,
    'automationAssignedChainIds': value.automationAssignedChainIds,
    'automationBlockedChainIds': value.automationBlockedChainIds,
    'workflowAssignedIds': value.workflowAssignedIds,
    'workflowBlockedIds': value.workflowBlockedIds,
    'categoryId': value.categoryId,
    'itemSpecifics': value.itemSpecifics,
    'strictItemSpecifics': value.strictItemSpecifics,
    'condition': value.condition,
    'brand': value.brand,
    'overrides': value.overrides,
    'policies': UpdateListingRequestPoliciesToJSON(value.policies),
    'packageWeightAndSize': value.packageWeightAndSize,
    'listingPolicies': value.listingPolicies,
    'shippingDetails': value.shippingDetails,
    'dispatchTimeMax': value.dispatchTimeMax,
    'shippingPackageDetails': value.shippingPackageDetails,
    'data': value.data,
  };
}

