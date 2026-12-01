import { exists, mapValues } from '../../runtime.ts';
import {
  ListAppsItem,
  ListAppsItemFromJSON,
  ListAppsItemFromJSONTyped,
  ListAppsItemToJSON,
} from '../app/ListAppsItem.ts';
import {
  UpdateDeveloperAppProfileResponseDataDecision,
  UpdateDeveloperAppProfileResponseDataDecisionFromJSON,
  UpdateDeveloperAppProfileResponseDataDecisionFromJSONTyped,
  UpdateDeveloperAppProfileResponseDataDecisionToJSON,
} from './UpdateDeveloperAppProfileResponseDataDecision.ts';

export interface UpdateDeveloperAppProfileResponseData {
  appId: string;
  listingStatus: string;
  /**
   * Material fields that differ from what Crossly approved — re-listing them needs review.
   */
  pendingReviewChanges: Array<string>;
  audience: UpdateDeveloperAppProfileResponseDataAudienceEnum;
  audienceOverride?: UpdateDeveloperAppProfileResponseDataAudienceOverrideEnum;
  /**
   * What the scopes alone imply (shown as "Automatic (…)").
   */
  inferredAudience: UpdateDeveloperAppProfileResponseDataInferredAudienceEnum;
  preview: ListAppsItem;
  decision?: UpdateDeveloperAppProfileResponseDataDecision | null;
}

export enum UpdateDeveloperAppProfileResponseDataAudienceEnum {
  Seller = 'seller',
  Both = 'both',
  Buyer = 'buyer'
}/**
*/
export enum UpdateDeveloperAppProfileResponseDataAudienceOverrideEnum {
  Seller = 'seller',
  Both = 'both',
  Buyer = 'buyer'
}/**
*/
export enum UpdateDeveloperAppProfileResponseDataInferredAudienceEnum {
  Seller = 'seller',
  Both = 'both',
  Buyer = 'buyer'
}

export function UpdateDeveloperAppProfileResponseDataFromJSON(json: any): UpdateDeveloperAppProfileResponseData {
  return UpdateDeveloperAppProfileResponseDataFromJSONTyped(json, false);
}

export function UpdateDeveloperAppProfileResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateDeveloperAppProfileResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'appId': json['appId'],
    'listingStatus': json['listingStatus'],
    'pendingReviewChanges': json['pendingReviewChanges'],
    'audience': json['audience'],
    'audienceOverride': !exists(json, 'audienceOverride') ? undefined : json['audienceOverride'],
    'inferredAudience': json['inferredAudience'],
    'preview': ListAppsItemFromJSON(json['preview']),
    'decision': !exists(json, 'decision') ? undefined : UpdateDeveloperAppProfileResponseDataDecisionFromJSON(json['decision']),
  };
}

export function UpdateDeveloperAppProfileResponseDataToJSON(value?: UpdateDeveloperAppProfileResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'appId': value.appId,
    'listingStatus': value.listingStatus,
    'pendingReviewChanges': value.pendingReviewChanges,
    'audience': value.audience,
    'audienceOverride': value.audienceOverride,
    'inferredAudience': value.inferredAudience,
    'preview': ListAppsItemToJSON(value.preview),
    'decision': UpdateDeveloperAppProfileResponseDataDecisionToJSON(value.decision),
  };
}

