import { exists, mapValues } from '../../runtime.ts';
import {
  UpdateWholesaleListingTierItem,
  UpdateWholesaleListingTierItemFromJSON,
  UpdateWholesaleListingTierItemFromJSONTyped,
  UpdateWholesaleListingTierItemToJSON,
} from './UpdateWholesaleListingTierItem.ts';

export interface UpdateWholesaleListingTierRequest {
  tiers: Array<UpdateWholesaleListingTierItem>;
}

export function UpdateWholesaleListingTierRequestFromJSON(json: any): UpdateWholesaleListingTierRequest {
  return UpdateWholesaleListingTierRequestFromJSONTyped(json, false);
}

export function UpdateWholesaleListingTierRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWholesaleListingTierRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'tiers': ((json['tiers'] as Array<any>).map(UpdateWholesaleListingTierItemFromJSON)),
  };
}

export function UpdateWholesaleListingTierRequestToJSON(value?: UpdateWholesaleListingTierRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'tiers': ((value.tiers as Array<any>).map(UpdateWholesaleListingTierItemToJSON)),
  };
}

