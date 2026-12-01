import { exists, mapValues } from '../../runtime.ts';
export interface CreateListingBulkUpdatePreviewRequestUpdatesCondition {
  set: CreateListingBulkUpdatePreviewRequestUpdatesConditionSetEnum;
}

export enum CreateListingBulkUpdatePreviewRequestUpdatesConditionSetEnum {
  New = 'new',
  Good = 'good',
  LikeNew = 'like_new',
  Fair = 'fair',
  Poor = 'poor',
  Refurbished = 'refurbished'
}

export function CreateListingBulkUpdatePreviewRequestUpdatesConditionFromJSON(json: any): CreateListingBulkUpdatePreviewRequestUpdatesCondition {
  return CreateListingBulkUpdatePreviewRequestUpdatesConditionFromJSONTyped(json, false);
}

export function CreateListingBulkUpdatePreviewRequestUpdatesConditionFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingBulkUpdatePreviewRequestUpdatesCondition {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'set': json['set'],
  };
}

export function CreateListingBulkUpdatePreviewRequestUpdatesConditionToJSON(value?: CreateListingBulkUpdatePreviewRequestUpdatesCondition | null): any {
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

