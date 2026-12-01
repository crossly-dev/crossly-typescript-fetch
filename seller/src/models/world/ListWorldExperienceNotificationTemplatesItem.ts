import { exists, mapValues } from '../../runtime.ts';
export interface ListWorldExperienceNotificationTemplatesItem {
  id: string;
  key: string;
  title: string;
  body: string;
  vars: Array<string>;
  status: ListWorldExperienceNotificationTemplatesItemStatusEnum;
  lane: ListWorldExperienceNotificationTemplatesItemLaneEnum;
  reviewReason?: string | null;
  reviewNote?: string | null;
  submittedAt: string;
  decidedAt?: string | null;
  updatedAt: string;
}

export enum ListWorldExperienceNotificationTemplatesItemStatusEnum {
  InReview = 'in_review',
  Rejected = 'rejected',
  Retired = 'retired',
  Approved = 'approved'
}/**
*/
export enum ListWorldExperienceNotificationTemplatesItemLaneEnum {
  Auto = 'auto',
  Human = 'human'
}

export function ListWorldExperienceNotificationTemplatesItemFromJSON(json: any): ListWorldExperienceNotificationTemplatesItem {
  return ListWorldExperienceNotificationTemplatesItemFromJSONTyped(json, false);
}

export function ListWorldExperienceNotificationTemplatesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldExperienceNotificationTemplatesItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'key': json['key'],
    'title': json['title'],
    'body': json['body'],
    'vars': json['vars'],
    'status': json['status'],
    'lane': json['lane'],
    'reviewReason': !exists(json, 'reviewReason') ? undefined : json['reviewReason'],
    'reviewNote': !exists(json, 'reviewNote') ? undefined : json['reviewNote'],
    'submittedAt': json['submittedAt'],
    'decidedAt': !exists(json, 'decidedAt') ? undefined : json['decidedAt'],
    'updatedAt': json['updatedAt'],
  };
}

export function ListWorldExperienceNotificationTemplatesItemToJSON(value?: ListWorldExperienceNotificationTemplatesItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'key': value.key,
    'title': value.title,
    'body': value.body,
    'vars': value.vars,
    'status': value.status,
    'lane': value.lane,
    'reviewReason': value.reviewReason,
    'reviewNote': value.reviewNote,
    'submittedAt': value.submittedAt,
    'decidedAt': value.decidedAt,
    'updatedAt': value.updatedAt,
  };
}

