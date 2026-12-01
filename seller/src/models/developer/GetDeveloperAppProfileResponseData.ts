import { exists, mapValues } from '../../runtime.ts';
import {
  ListAppsItem,
  ListAppsItemFromJSON,
  ListAppsItemFromJSONTyped,
  ListAppsItemToJSON,
} from '../app/ListAppsItem.ts';

export interface GetDeveloperAppProfileResponseData {
  appId: string;
  listingStatus: string;
  /**
   * Material fields that differ from what Crossly approved — re-listing them needs review.
   */
  pendingReviewChanges: Array<string>;
  audience: GetDeveloperAppProfileResponseDataAudienceEnum;
  audienceOverride?: GetDeveloperAppProfileResponseDataAudienceOverrideEnum;
  /**
   * What the scopes alone imply (shown as "Automatic (…)").
   */
  inferredAudience: GetDeveloperAppProfileResponseDataInferredAudienceEnum;
  preview: ListAppsItem;
}

export enum GetDeveloperAppProfileResponseDataAudienceEnum {
  Seller = 'seller',
  Both = 'both',
  Buyer = 'buyer'
}/**
*/
export enum GetDeveloperAppProfileResponseDataAudienceOverrideEnum {
  Seller = 'seller',
  Both = 'both',
  Buyer = 'buyer'
}/**
*/
export enum GetDeveloperAppProfileResponseDataInferredAudienceEnum {
  Seller = 'seller',
  Both = 'both',
  Buyer = 'buyer'
}

export function GetDeveloperAppProfileResponseDataFromJSON(json: any): GetDeveloperAppProfileResponseData {
  return GetDeveloperAppProfileResponseDataFromJSONTyped(json, false);
}

export function GetDeveloperAppProfileResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetDeveloperAppProfileResponseData {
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
  };
}

export function GetDeveloperAppProfileResponseDataToJSON(value?: GetDeveloperAppProfileResponseData | null): any {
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
  };
}

