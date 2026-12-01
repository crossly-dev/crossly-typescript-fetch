import { exists, mapValues } from '../../runtime.ts';
import {
  CreateListingBulkUpdatePreviewResponseRejectsReasons,
  CreateListingBulkUpdatePreviewResponseRejectsReasonsFromJSON,
  CreateListingBulkUpdatePreviewResponseRejectsReasonsFromJSONTyped,
  CreateListingBulkUpdatePreviewResponseRejectsReasonsToJSON,
} from './CreateListingBulkUpdatePreviewResponseRejectsReasons.ts';

export interface CreateListingBulkUpdatePreviewResponseRejects {
  listings: number;
  reasons: Array<CreateListingBulkUpdatePreviewResponseRejectsReasons>;
}

export function CreateListingBulkUpdatePreviewResponseRejectsFromJSON(json: any): CreateListingBulkUpdatePreviewResponseRejects {
  return CreateListingBulkUpdatePreviewResponseRejectsFromJSONTyped(json, false);
}

export function CreateListingBulkUpdatePreviewResponseRejectsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingBulkUpdatePreviewResponseRejects {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'listings': json['listings'],
    'reasons': ((json['reasons'] as Array<any>).map(CreateListingBulkUpdatePreviewResponseRejectsReasonsFromJSON)),
  };
}

export function CreateListingBulkUpdatePreviewResponseRejectsToJSON(value?: CreateListingBulkUpdatePreviewResponseRejects | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'listings': value.listings,
    'reasons': ((value.reasons as Array<any>).map(CreateListingBulkUpdatePreviewResponseRejectsReasonsToJSON)),
  };
}

