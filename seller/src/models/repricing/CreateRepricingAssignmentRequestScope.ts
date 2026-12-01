import { exists, mapValues } from '../../runtime.ts';
export interface CreateRepricingAssignmentRequestScope {
  kind: string;
  listingIds?: Array<string>;
  category?: string;
  savedViewId?: string;
}

export function CreateRepricingAssignmentRequestScopeFromJSON(json: any): CreateRepricingAssignmentRequestScope {
  return CreateRepricingAssignmentRequestScopeFromJSONTyped(json, false);
}

export function CreateRepricingAssignmentRequestScopeFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateRepricingAssignmentRequestScope {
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

export function CreateRepricingAssignmentRequestScopeToJSON(value?: CreateRepricingAssignmentRequestScope | null): any {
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

