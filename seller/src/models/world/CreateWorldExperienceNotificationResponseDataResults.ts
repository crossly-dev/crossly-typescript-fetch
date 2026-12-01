import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldExperienceNotificationResponseDataResults {
  sub?: string | null;
  status: CreateWorldExperienceNotificationResponseDataResultsStatusEnum;
  reason?: CreateWorldExperienceNotificationResponseDataResultsReasonEnum;
}

export enum CreateWorldExperienceNotificationResponseDataResultsStatusEnum {
  Sent = 'sent',
  Suppressed = 'suppressed'
}/**
*/
export enum CreateWorldExperienceNotificationResponseDataResultsReasonEnum {
  QuietHours = 'quiet_hours',
  Rating = 'rating',
  AgeUnknown = 'age_unknown',
  TemplateNotApproved = 'template_not_approved',
  NotOptedIn = 'not_opted_in',
  Under13 = 'under_13',
  ExperienceBan = 'experience_ban',
  PlatformBan = 'platform_ban',
  BlockedCreator = 'blocked_creator',
  PlayerDailyLimit = 'player_daily_limit',
  SameTemplateRecently = 'same_template_recently',
  ExperienceHourlyLimit = 'experience_hourly_limit',
  UnknownPlayer = 'unknown_player',
  Filtered = 'filtered'
}

export function CreateWorldExperienceNotificationResponseDataResultsFromJSON(json: any): CreateWorldExperienceNotificationResponseDataResults {
  return CreateWorldExperienceNotificationResponseDataResultsFromJSONTyped(json, false);
}

export function CreateWorldExperienceNotificationResponseDataResultsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperienceNotificationResponseDataResults {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'sub': !exists(json, 'sub') ? undefined : json['sub'],
    'status': json['status'],
    'reason': !exists(json, 'reason') ? undefined : json['reason'],
  };
}

export function CreateWorldExperienceNotificationResponseDataResultsToJSON(value?: CreateWorldExperienceNotificationResponseDataResults | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'sub': value.sub,
    'status': value.status,
    'reason': value.reason,
  };
}

