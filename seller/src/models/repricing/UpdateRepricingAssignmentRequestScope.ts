import { exists, mapValues } from '../../runtime.ts';
export interface UpdateRepricingAssignmentRequestScope {
  kind: string;
  listingIds?: Array<string>;
  category?: string;
  savedViewId?: string;
}

export function UpdateRepricingAssignmentRequestScopeFromJSON(json: any): UpdateRepricingAssignmentRequestScope {
  return UpdateRepricingAssignmentRequestScopeFromJSONTyped(json, false);
}

export function UpdateRepricingAssignmentRequestScopeFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateRepricingAssignmentRequestScope {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'kind': json['kind'],
    'listingIds': !exists(json, 'listingIds') ? undefined : json['listingIds'],
    'category': !exists(json, 'category') ? undefined : json['category'],
    'savedViewId': !exists(json, 'savedViewId') ? undefined : json['savedViewId'],
  };
}

export function UpdateRepricingAssignmentRequestScopeToJSON(value?: UpdateRepricingAssignmentRequestScope | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'kind': value.kind,
    'listingIds': value.listingIds,
    'category': value.category,
    'savedViewId': value.savedViewId,
  };
}

