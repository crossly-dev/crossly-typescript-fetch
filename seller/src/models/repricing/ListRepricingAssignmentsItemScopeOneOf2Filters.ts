import { exists, mapValues } from '../../runtime.ts';
export interface ListRepricingAssignmentsItemScopeOneOf2Filters {
  search?: string | null;
  platforms?: Array<string> | null;
  notOnPlatforms?: Array<string> | null;
  labelsAny?: Array<string> | null;
  tagsAny?: Array<string> | null;
  productSetId?: string | null;
}

export function ListRepricingAssignmentsItemScopeOneOf2FiltersFromJSON(json: any): ListRepricingAssignmentsItemScopeOneOf2Filters {
  return ListRepricingAssignmentsItemScopeOneOf2FiltersFromJSONTyped(json, false);
}

export function ListRepricingAssignmentsItemScopeOneOf2FiltersFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListRepricingAssignmentsItemScopeOneOf2Filters {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'search': !exists(json, 'search') ? undefined : json['search'],
    'platforms': !exists(json, 'platforms') ? undefined : json['platforms'],
    'notOnPlatforms': !exists(json, 'notOnPlatforms') ? undefined : json['notOnPlatforms'],
    'labelsAny': !exists(json, 'labelsAny') ? undefined : json['labelsAny'],
    'tagsAny': !exists(json, 'tagsAny') ? undefined : json['tagsAny'],
    'productSetId': !exists(json, 'productSetId') ? undefined : json['productSetId'],
  };
}

export function ListRepricingAssignmentsItemScopeOneOf2FiltersToJSON(value?: ListRepricingAssignmentsItemScopeOneOf2Filters | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'search': value.search,
    'platforms': value.platforms,
    'notOnPlatforms': value.notOnPlatforms,
    'labelsAny': value.labelsAny,
    'tagsAny': value.tagsAny,
    'productSetId': value.productSetId,
  };
}

