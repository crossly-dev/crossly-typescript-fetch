import { exists, mapValues } from '../../runtime.ts';
export interface CreateProductSetMemberRequest {
  /**
   * Add these as explicit 'include' picks (clears an earlier 'exclude' of the same listing).
   */
  add?: Array<string>;
  /**
   * Pin these OUT even when the filters match them.
   */
  exclude?: Array<string>;
  /**
   * Drop any explicit pick (include or exclude) for these — back to filters-only.
   */
  remove?: Array<string>;
}

export function CreateProductSetMemberRequestFromJSON(json: any): CreateProductSetMemberRequest {
  return CreateProductSetMemberRequestFromJSONTyped(json, false);
}

export function CreateProductSetMemberRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateProductSetMemberRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'add': !exists(json, 'add') ? undefined : json['add'],
    'exclude': !exists(json, 'exclude') ? undefined : json['exclude'],
    'remove': !exists(json, 'remove') ? undefined : json['remove'],
  };
}

export function CreateProductSetMemberRequestToJSON(value?: CreateProductSetMemberRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'add': value.add,
    'exclude': value.exclude,
    'remove': value.remove,
  };
}

