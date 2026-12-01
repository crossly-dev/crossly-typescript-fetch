import { exists } from '../../runtime.ts';
import { UpdateListingRequestOverridesValueValue } from './UpdateListingRequestOverridesValueValue.ts';
import { UpdateListingRequestPolicies, UpdateListingRequestPoliciesFromJSON, UpdateListingRequestPoliciesToJSON } from './UpdateListingRequestPolicies.ts';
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
	if (json == null) return json;
	return {
		'changes': json['changes'] ?? undefined,
		'aiMediaUrls': json['aiMediaUrls'] ?? undefined,
		'aiMediaDeclared': json['aiMediaDeclared'] ?? undefined,
		'platforms': json['platforms'] ?? undefined,
		'storefrontId': json['storefrontId'] ?? undefined,
		'automationAssignedRuleIds': json['automationAssignedRuleIds'] ?? undefined,
		'automationBlockedRuleIds': json['automationBlockedRuleIds'] ?? undefined,
		'automationAssignedChainIds': json['automationAssignedChainIds'] ?? undefined,
		'automationBlockedChainIds': json['automationBlockedChainIds'] ?? undefined,
		'workflowAssignedIds': json['workflowAssignedIds'] ?? undefined,
		'workflowBlockedIds': json['workflowBlockedIds'] ?? undefined,
		'categoryId': json['categoryId'] ?? undefined,
		'itemSpecifics': json['itemSpecifics'] ?? undefined,
		'strictItemSpecifics': json['strictItemSpecifics'] ?? undefined,
		'condition': json['condition'] ?? undefined,
		'brand': json['brand'] ?? undefined,
		'overrides': json['overrides'] ?? undefined,
		'policies': !exists(json, 'policies') ? undefined : UpdateListingRequestPoliciesFromJSON(json['policies']),
		'packageWeightAndSize': json['packageWeightAndSize'] ?? undefined,
		'listingPolicies': json['listingPolicies'] ?? undefined,
		'shippingDetails': json['shippingDetails'] ?? undefined,
		'dispatchTimeMax': json['dispatchTimeMax'] ?? undefined,
		'shippingPackageDetails': json['shippingPackageDetails'] ?? undefined,
		'data': json['data'] ?? undefined,
	};
}
export function UpdateListingRequestToJSON(value?: UpdateListingRequest | null): any {
	if (value == null) return value;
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
