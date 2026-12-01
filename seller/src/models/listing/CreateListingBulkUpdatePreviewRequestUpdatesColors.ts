import { exists, mapValues } from '../../runtime.ts';
export interface CreateListingBulkUpdatePreviewRequestUpdatesColors {
  set: Array<string>;
}

export function CreateListingBulkUpdatePreviewRequestUpdatesColorsFromJSON(json: any): CreateListingBulkUpdatePreviewRequestUpdatesColors {
  return CreateListingBulkUpdatePreviewRequestUpdatesColorsFromJSONTyped(json, false);
}

export function CreateListingBulkUpdatePreviewRequestUpdatesColorsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingBulkUpdatePreviewRequestUpdatesColors {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'set': json['set'],
  };
}

export function CreateListingBulkUpdatePreviewRequestUpdatesColorsToJSON(value?: CreateListingBulkUpdatePreviewRequestUpdatesColors | null): any {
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

