import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldExperienceModerationResponseDataActions,
  GetWorldExperienceModerationResponseDataActionsFromJSON,
  GetWorldExperienceModerationResponseDataActionsFromJSONTyped,
  GetWorldExperienceModerationResponseDataActionsToJSON,
} from './GetWorldExperienceModerationResponseDataActions.ts';
import {
  GetWorldExperienceModerationResponseDataLatestReview,
  GetWorldExperienceModerationResponseDataLatestReviewFromJSON,
  GetWorldExperienceModerationResponseDataLatestReviewFromJSONTyped,
  GetWorldExperienceModerationResponseDataLatestReviewToJSON,
} from './GetWorldExperienceModerationResponseDataLatestReview.ts';
import {
  GetWorldExperienceModerationResponseDataScan,
  GetWorldExperienceModerationResponseDataScanFromJSON,
  GetWorldExperienceModerationResponseDataScanFromJSONTyped,
  GetWorldExperienceModerationResponseDataScanToJSON,
} from './GetWorldExperienceModerationResponseDataScan.ts';
import {
  GetWorldExperienceModerationResponseDataStrikes,
  GetWorldExperienceModerationResponseDataStrikesFromJSON,
  GetWorldExperienceModerationResponseDataStrikesFromJSONTyped,
  GetWorldExperienceModerationResponseDataStrikesToJSON,
} from './GetWorldExperienceModerationResponseDataStrikes.ts';
import {
  GetWorldExperienceModerationResponseDataTrustedLane,
  GetWorldExperienceModerationResponseDataTrustedLaneFromJSON,
  GetWorldExperienceModerationResponseDataTrustedLaneFromJSONTyped,
  GetWorldExperienceModerationResponseDataTrustedLaneToJSON,
} from './GetWorldExperienceModerationResponseDataTrustedLane.ts';

export interface GetWorldExperienceModerationResponseData {
  experienceId: string;
  moderationState: string;
  moderationReason?: string | null;
  moderationAt?: string | null;
  rating: string;
  latestReview?: GetWorldExperienceModerationResponseDataLatestReview | null;
  scan?: GetWorldExperienceModerationResponseDataScan | null;
  strikes: Array<GetWorldExperienceModerationResponseDataStrikes>;
  trustedLane: GetWorldExperienceModerationResponseDataTrustedLane;
  openReports: number;
  activeBans: number;
  actions: Array<GetWorldExperienceModerationResponseDataActions>;
}

export function GetWorldExperienceModerationResponseDataFromJSON(json: any): GetWorldExperienceModerationResponseData {
  return GetWorldExperienceModerationResponseDataFromJSONTyped(json, false);
}

export function GetWorldExperienceModerationResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceModerationResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'experienceId': json['experienceId'],
    'moderationState': json['moderationState'],
    'moderationReason': !exists(json, 'moderationReason') ? undefined : json['moderationReason'],
    'moderationAt': !exists(json, 'moderationAt') ? undefined : json['moderationAt'],
    'rating': json['rating'],
    'latestReview': !exists(json, 'latestReview') ? undefined : GetWorldExperienceModerationResponseDataLatestReviewFromJSON(json['latestReview']),
    'scan': !exists(json, 'scan') ? undefined : GetWorldExperienceModerationResponseDataScanFromJSON(json['scan']),
    'strikes': ((json['strikes'] as Array<any>).map(GetWorldExperienceModerationResponseDataStrikesFromJSON)),
    'trustedLane': GetWorldExperienceModerationResponseDataTrustedLaneFromJSON(json['trustedLane']),
    'openReports': json['openReports'],
    'activeBans': json['activeBans'],
    'actions': ((json['actions'] as Array<any>).map(GetWorldExperienceModerationResponseDataActionsFromJSON)),
  };
}

export function GetWorldExperienceModerationResponseDataToJSON(value?: GetWorldExperienceModerationResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'experienceId': value.experienceId,
    'moderationState': value.moderationState,
    'moderationReason': value.moderationReason,
    'moderationAt': value.moderationAt,
    'rating': value.rating,
    'latestReview': GetWorldExperienceModerationResponseDataLatestReviewToJSON(value.latestReview),
    'scan': GetWorldExperienceModerationResponseDataScanToJSON(value.scan),
    'strikes': ((value.strikes as Array<any>).map(GetWorldExperienceModerationResponseDataStrikesToJSON)),
    'trustedLane': GetWorldExperienceModerationResponseDataTrustedLaneToJSON(value.trustedLane),
    'openReports': value.openReports,
    'activeBans': value.activeBans,
    'actions': ((value.actions as Array<any>).map(GetWorldExperienceModerationResponseDataActionsToJSON)),
  };
}

