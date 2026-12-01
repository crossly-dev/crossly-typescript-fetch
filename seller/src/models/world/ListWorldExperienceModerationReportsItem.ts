import { exists, mapValues } from '../../runtime.ts';
import {
  ListWorldExperienceModerationReportsItemContext,
  ListWorldExperienceModerationReportsItemContextFromJSON,
  ListWorldExperienceModerationReportsItemContextFromJSONTyped,
  ListWorldExperienceModerationReportsItemContextToJSON,
} from './ListWorldExperienceModerationReportsItemContext.ts';

export interface ListWorldExperienceModerationReportsItem {
  id: string;
  experienceId: string;
  experienceName?: string | null;
  serverId?: string | null;
  placeId?: string | null;
  versionNumber?: number | null;
  targetKind: string;
  targetSub?: string | null;
  targetInstanceId?: number | null;
  chatLineId?: string | null;
  reason: string;
  detail: string;
  source: string;
  severe: boolean;
  status: string;
  context: ListWorldExperienceModerationReportsItemContext;
  resolution?: { [key: string]: any; } | null;
  createdAt: string;
  actionedAt?: string | null;
}

export function ListWorldExperienceModerationReportsItemFromJSON(json: any): ListWorldExperienceModerationReportsItem {
  return ListWorldExperienceModerationReportsItemFromJSONTyped(json, false);
}

export function ListWorldExperienceModerationReportsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldExperienceModerationReportsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'experienceId': json['experienceId'],
    'experienceName': !exists(json, 'experienceName') ? undefined : json['experienceName'],
    'serverId': !exists(json, 'serverId') ? undefined : json['serverId'],
    'placeId': !exists(json, 'placeId') ? undefined : json['placeId'],
    'versionNumber': !exists(json, 'versionNumber') ? undefined : json['versionNumber'],
    'targetKind': json['targetKind'],
    'targetSub': !exists(json, 'targetSub') ? undefined : json['targetSub'],
    'targetInstanceId': !exists(json, 'targetInstanceId') ? undefined : json['targetInstanceId'],
    'chatLineId': !exists(json, 'chatLineId') ? undefined : json['chatLineId'],
    'reason': json['reason'],
    'detail': json['detail'],
    'source': json['source'],
    'severe': json['severe'],
    'status': json['status'],
    'context': ListWorldExperienceModerationReportsItemContextFromJSON(json['context']),
    'resolution': !exists(json, 'resolution') ? undefined : json['resolution'],
    'createdAt': json['createdAt'],
    'actionedAt': !exists(json, 'actionedAt') ? undefined : json['actionedAt'],
  };
}

export function ListWorldExperienceModerationReportsItemToJSON(value?: ListWorldExperienceModerationReportsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'experienceId': value.experienceId,
    'experienceName': value.experienceName,
    'serverId': value.serverId,
    'placeId': value.placeId,
    'versionNumber': value.versionNumber,
    'targetKind': value.targetKind,
    'targetSub': value.targetSub,
    'targetInstanceId': value.targetInstanceId,
    'chatLineId': value.chatLineId,
    'reason': value.reason,
    'detail': value.detail,
    'source': value.source,
    'severe': value.severe,
    'status': value.status,
    'context': ListWorldExperienceModerationReportsItemContextToJSON(value.context),
    'resolution': value.resolution,
    'createdAt': value.createdAt,
    'actionedAt': value.actionedAt,
  };
}

