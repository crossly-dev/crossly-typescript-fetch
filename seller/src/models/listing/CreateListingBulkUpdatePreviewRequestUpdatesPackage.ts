import { exists, mapValues } from '../../runtime.ts';
/**
 * Package weight (lb + oz) and box (inches). Omitted keys are left alone; null clears.
 */
export interface CreateListingBulkUpdatePreviewRequestUpdatesPackage {
  weightLb?: number | null;
  weightOz?: number | null;
  lengthIn?: number | null;
  widthIn?: number | null;
  heightIn?: number | null;
}

export function CreateListingBulkUpdatePreviewRequestUpdatesPackageFromJSON(json: any): CreateListingBulkUpdatePreviewRequestUpdatesPackage {
  return CreateListingBulkUpdatePreviewRequestUpdatesPackageFromJSONTyped(json, false);
}

export function CreateListingBulkUpdatePreviewRequestUpdatesPackageFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingBulkUpdatePreviewRequestUpdatesPackage {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'weightLb': !exists(json, 'weightLb') ? undefined : json['weightLb'],
    'weightOz': !exists(json, 'weightOz') ? undefined : json['weightOz'],
    'lengthIn': !exists(json, 'lengthIn') ? undefined : json['lengthIn'],
    'widthIn': !exists(json, 'widthIn') ? undefined : json['widthIn'],
    'heightIn': !exists(json, 'heightIn') ? undefined : json['heightIn'],
  };
}

export function CreateListingBulkUpdatePreviewRequestUpdatesPackageToJSON(value?: CreateListingBulkUpdatePreviewRequestUpdatesPackage | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'weightLb': value.weightLb,
    'weightOz': value.weightOz,
    'lengthIn': value.lengthIn,
    'widthIn': value.widthIn,
    'heightIn': value.heightIn,
  };
}

