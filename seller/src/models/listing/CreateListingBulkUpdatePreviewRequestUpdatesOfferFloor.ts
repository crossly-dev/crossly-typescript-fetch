import { exists, mapValues } from '../../runtime.ts';
/**
 * The auto-decline floor on those marketplaces: `set` dollars (null clears), or `percentOfPrice` of the price.
 */
export interface CreateListingBulkUpdatePreviewRequestUpdatesOfferFloor {
  set?: number | null;
  percentOfPrice?: number;
}

export function CreateListingBulkUpdatePreviewRequestUpdatesOfferFloorFromJSON(json: any): CreateListingBulkUpdatePreviewRequestUpdatesOfferFloor {
  return CreateListingBulkUpdatePreviewRequestUpdatesOfferFloorFromJSONTyped(json, false);
}

export function CreateListingBulkUpdatePreviewRequestUpdatesOfferFloorFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingBulkUpdatePreviewRequestUpdatesOfferFloor {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'set': !exists(json, 'set') ? undefined : json['set'],
    'percentOfPrice': !exists(json, 'percentOfPrice') ? undefined : json['percentOfPrice'],
  };
}

export function CreateListingBulkUpdatePreviewRequestUpdatesOfferFloorToJSON(value?: CreateListingBulkUpdatePreviewRequestUpdatesOfferFloor | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'set': value.set,
    'percentOfPrice': value.percentOfPrice,
  };
}

