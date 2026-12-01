import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldGameMineResponseDataExperience,
  GetWorldGameMineResponseDataExperienceFromJSON,
  GetWorldGameMineResponseDataExperienceFromJSONTyped,
  GetWorldGameMineResponseDataExperienceToJSON,
} from './GetWorldGameMineResponseDataExperience.ts';
import {
  GetWorldGameMineResponseDataLatestPublish,
  GetWorldGameMineResponseDataLatestPublishFromJSON,
  GetWorldGameMineResponseDataLatestPublishFromJSONTyped,
  GetWorldGameMineResponseDataLatestPublishToJSON,
} from './GetWorldGameMineResponseDataLatestPublish.ts';
import {
  GetWorldGameMineResponseDataModeration,
  GetWorldGameMineResponseDataModerationFromJSON,
  GetWorldGameMineResponseDataModerationFromJSONTyped,
  GetWorldGameMineResponseDataModerationToJSON,
} from './GetWorldGameMineResponseDataModeration.ts';
import {
  GetWorldGameMineResponseDataNextSteps,
  GetWorldGameMineResponseDataNextStepsFromJSON,
  GetWorldGameMineResponseDataNextStepsFromJSONTyped,
  GetWorldGameMineResponseDataNextStepsToJSON,
} from './GetWorldGameMineResponseDataNextSteps.ts';
import {
  GetWorldGameMineResponseDataTabsItem,
  GetWorldGameMineResponseDataTabsItemFromJSON,
  GetWorldGameMineResponseDataTabsItemFromJSONTyped,
  GetWorldGameMineResponseDataTabsItemToJSON,
} from './GetWorldGameMineResponseDataTabsItem.ts';
import {
  GetWorldGameMineResponseDataTimeline,
  GetWorldGameMineResponseDataTimelineFromJSON,
  GetWorldGameMineResponseDataTimelineFromJSONTyped,
  GetWorldGameMineResponseDataTimelineToJSON,
} from './GetWorldGameMineResponseDataTimeline.ts';

export interface GetWorldGameMineResponseData {
  id: string;
  engine: GetWorldGameMineResponseDataEngineEnum;
  name: string;
  status: GetWorldGameMineResponseDataStatusEnum;
  role: GetWorldGameMineResponseDataRoleEnum;
  permissions: Array<string>;
  tabs: Array<GetWorldGameMineResponseDataTabsItem>;
  timeline: Array<GetWorldGameMineResponseDataTimeline>;
  thumbnailUrl?: string | null;
  playersNow?: number | null;
  liveServers: number;
  openReports: number;
  moderation: GetWorldGameMineResponseDataModeration;
  latestPublish?: GetWorldGameMineResponseDataLatestPublish | null;
  startPlaceId?: string | null;
  experience?: GetWorldGameMineResponseDataExperience | null;
  /**
   * Classic: the package with its versions and 30-day stats; 3D: null.
   */
  classic?: { [key: string]: any; } | null;
  nextSteps: Array<GetWorldGameMineResponseDataNextSteps>;
  deletedAt?: string | null;
  restorableUntil?: string | null;
}

export enum GetWorldGameMineResponseDataEngineEnum {
  World = 'world',
  Classic = 'classic'
}/**
*/
export enum GetWorldGameMineResponseDataStatusEnum {
  Draft = 'draft',
  Archived = 'archived',
  Private = 'private',
  Unlisted = 'unlisted',
  Public = 'public',
  InReview = 'in_review',
  ChangesRequested = 'changes_requested',
  Friends = 'friends',
  Deleted = 'deleted'
}/**
*/
export enum GetWorldGameMineResponseDataRoleEnum {
  Owner = 'owner',
  Editor = 'editor',
  Admin = 'admin',
  Scripter = 'scripter',
  Builder = 'builder',
  Tester = 'tester',
  Analyst = 'analyst'
}

export function GetWorldGameMineResponseDataFromJSON(json: any): GetWorldGameMineResponseData {
  return GetWorldGameMineResponseDataFromJSONTyped(json, false);
}

export function GetWorldGameMineResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldGameMineResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'engine': json['engine'],
    'name': json['name'],
    'status': json['status'],
    'role': json['role'],
    'permissions': json['permissions'],
    'tabs': ((json['tabs'] as Array<any>).map(GetWorldGameMineResponseDataTabsItemFromJSON)),
    'timeline': ((json['timeline'] as Array<any>).map(GetWorldGameMineResponseDataTimelineFromJSON)),
    'thumbnailUrl': !exists(json, 'thumbnailUrl') ? undefined : json['thumbnailUrl'],
    'playersNow': !exists(json, 'playersNow') ? undefined : json['playersNow'],
    'liveServers': json['liveServers'],
    'openReports': json['openReports'],
    'moderation': GetWorldGameMineResponseDataModerationFromJSON(json['moderation']),
    'latestPublish': !exists(json, 'latestPublish') ? undefined : GetWorldGameMineResponseDataLatestPublishFromJSON(json['latestPublish']),
    'startPlaceId': !exists(json, 'startPlaceId') ? undefined : json['startPlaceId'],
    'experience': !exists(json, 'experience') ? undefined : GetWorldGameMineResponseDataExperienceFromJSON(json['experience']),
    'classic': !exists(json, 'classic') ? undefined : json['classic'],
    'nextSteps': ((json['nextSteps'] as Array<any>).map(GetWorldGameMineResponseDataNextStepsFromJSON)),
    'deletedAt': !exists(json, 'deletedAt') ? undefined : json['deletedAt'],
    'restorableUntil': !exists(json, 'restorableUntil') ? undefined : json['restorableUntil'],
  };
}

export function GetWorldGameMineResponseDataToJSON(value?: GetWorldGameMineResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'engine': value.engine,
    'name': value.name,
    'status': value.status,
    'role': value.role,
    'permissions': value.permissions,
    'tabs': ((value.tabs as Array<any>).map(GetWorldGameMineResponseDataTabsItemToJSON)),
    'timeline': ((value.timeline as Array<any>).map(GetWorldGameMineResponseDataTimelineToJSON)),
    'thumbnailUrl': value.thumbnailUrl,
    'playersNow': value.playersNow,
    'liveServers': value.liveServers,
    'openReports': value.openReports,
    'moderation': GetWorldGameMineResponseDataModerationToJSON(value.moderation),
    'latestPublish': GetWorldGameMineResponseDataLatestPublishToJSON(value.latestPublish),
    'startPlaceId': value.startPlaceId,
    'experience': GetWorldGameMineResponseDataExperienceToJSON(value.experience),
    'classic': value.classic,
    'nextSteps': ((value.nextSteps as Array<any>).map(GetWorldGameMineResponseDataNextStepsToJSON)),
    'deletedAt': value.deletedAt,
    'restorableUntil': value.restorableUntil,
  };
}

