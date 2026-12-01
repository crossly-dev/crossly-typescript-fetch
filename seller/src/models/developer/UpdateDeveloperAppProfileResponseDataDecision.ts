import { exists, mapValues } from '../../runtime.ts';
import {
  UpdateDeveloperAppProfileResponseDataDecisionChangedItem,
  UpdateDeveloperAppProfileResponseDataDecisionChangedItemFromJSON,
  UpdateDeveloperAppProfileResponseDataDecisionChangedItemFromJSONTyped,
  UpdateDeveloperAppProfileResponseDataDecisionChangedItemToJSON,
} from './UpdateDeveloperAppProfileResponseDataDecisionChangedItem.ts';

export interface UpdateDeveloperAppProfileResponseDataDecision {
  status: UpdateDeveloperAppProfileResponseDataDecisionStatusEnum;
  /**
   * True when the change needs Crossly's review before the app is public.
   */
  needsReview: boolean;
  /**
   * The material fields that triggered review (empty when none did).
   */
  changed: Array<UpdateDeveloperAppProfileResponseDataDecisionChangedItem>;
}

export enum UpdateDeveloperAppProfileResponseDataDecisionStatusEnum {
  Unlisted = 'unlisted',
  Listed = 'listed',
  Rejected = 'rejected',
  PendingReview = 'pending_review'
}

export function UpdateDeveloperAppProfileResponseDataDecisionFromJSON(json: any): UpdateDeveloperAppProfileResponseDataDecision {
  return UpdateDeveloperAppProfileResponseDataDecisionFromJSONTyped(json, false);
}

export function UpdateDeveloperAppProfileResponseDataDecisionFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateDeveloperAppProfileResponseDataDecision {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'status': json['status'],
    'needsReview': json['needsReview'],
    'changed': ((json['changed'] as Array<any>).map(UpdateDeveloperAppProfileResponseDataDecisionChangedItemFromJSON)),
  };
}

export function UpdateDeveloperAppProfileResponseDataDecisionToJSON(value?: UpdateDeveloperAppProfileResponseDataDecision | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'status': value.status,
    'needsReview': value.needsReview,
    'changed': ((value.changed as Array<any>).map(UpdateDeveloperAppProfileResponseDataDecisionChangedItemToJSON)),
  };
}

