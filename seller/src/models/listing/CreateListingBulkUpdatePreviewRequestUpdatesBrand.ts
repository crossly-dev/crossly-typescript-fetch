import { exists, mapValues } from '../../runtime.ts';
export interface CreateListingBulkUpdatePreviewRequestUpdatesBrand {
  set: string | null;
}

export function CreateListingBulkUpdatePreviewRequestUpdatesBrandFromJSON(json: any): CreateListingBulkUpdatePreviewRequestUpdatesBrand {
  return CreateListingBulkUpdatePreviewRequestUpdatesBrandFromJSONTyped(json, false);
}

export function CreateListingBulkUpdatePreviewRequestUpdatesBrandFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingBulkUpdatePreviewRequestUpdatesBrand {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'set': json['set'],
  };
}

export function CreateListingBulkUpdatePreviewRequestUpdatesBrandToJSON(value?: CreateListingBulkUpdatePreviewRequestUpdatesBrand | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'set': value.set,
  };
}

