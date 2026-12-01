import { exists, mapValues } from '../../runtime.ts';
import {
  UpdateDeveloperAppListingResponseDataDecisionChangedItem,
  UpdateDeveloperAppListingResponseDataDecisionChangedItemFromJSON,
  UpdateDeveloperAppListingResponseDataDecisionChangedItemFromJSONTyped,
  UpdateDeveloperAppListingResponseDataDecisionChangedItemToJSON,
} from './UpdateDeveloperAppListingResponseDataDecisionChangedItem.ts';

export interface UpdateDeveloperAppListingResponseDataDecision {
  status: UpdateDeveloperAppListingResponseDataDecisionStatusEnum;
  /**
   * True when the change needs Crossly's review before the app is public.
   */
  needsReview: boolean;
  /**
   * The material fields that triggered review (empty when none did).
   */
  changed: Array<UpdateDeveloperAppListingResponseDataDecisionChangedItem>;
}

export enum UpdateDeveloperAppListingResponseDataDecisionStatusEnum {
  Unlisted = 'unlisted',
  Listed = 'listed',
  Rejected = 'rejected',
  PendingReview = 'pending_review'
}

export function UpdateDeveloperAppListingResponseDataDecisionFromJSON(json: any): UpdateDeveloperAppListingResponseDataDecision {
  return UpdateDeveloperAppListingResponseDataDecisionFromJSONTyped(json, false);
}

export function UpdateDeveloperAppListingResponseDataDecisionFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateDeveloperAppListingResponseDataDecision {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'status': json['status'],
    'needsReview': json['needsReview'],
    'changed': ((json['changed'] as Array<any>).map(UpdateDeveloperAppListingResponseDataDecisionChangedItemFromJSON)),
  };
}

export function UpdateDeveloperAppListingResponseDataDecisionToJSON(value?: UpdateDeveloperAppListingResponseDataDecision | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'status': value.status,
    'needsReview': value.needsReview,
    'changed': ((value.changed as Array<any>).map(UpdateDeveloperAppListingResponseDataDecisionChangedItemToJSON)),
  };
}

