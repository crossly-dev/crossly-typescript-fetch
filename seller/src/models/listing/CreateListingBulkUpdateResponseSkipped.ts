import { exists, mapValues } from '../../runtime.ts';
export interface CreateListingBulkUpdateResponseSkipped {
  cogs?: number | null;
}

export function CreateListingBulkUpdateResponseSkippedFromJSON(json: any): CreateListingBulkUpdateResponseSkipped {
  return CreateListingBulkUpdateResponseSkippedFromJSONTyped(json, false);
}

export function CreateListingBulkUpdateResponseSkippedFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingBulkUpdateResponseSkipped {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'cogs': !exists(json, 'cogs') ? undefined : json['cogs'],
  };
}

export function CreateListingBulkUpdateResponseSkippedToJSON(value?: CreateListingBulkUpdateResponseSkipped | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'cogs': value.cogs,
  };
}

