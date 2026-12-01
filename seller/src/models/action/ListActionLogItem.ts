import { exists, mapValues } from '../../runtime.ts';
import {
  ListActionLogItemDetail,
  ListActionLogItemDetailFromJSON,
  ListActionLogItemDetailFromJSONTyped,
  ListActionLogItemDetailToJSON,
} from './ListActionLogItemDetail.ts';
import {
  ListActionLogItemView,
  ListActionLogItemViewFromJSON,
  ListActionLogItemViewFromJSONTyped,
  ListActionLogItemViewToJSON,
} from './ListActionLogItemView.ts';

export interface ListActionLogItem {
  /**
   * The Crossly event id (Watchtower `idempotency_key` / `metadata.crossly_event_id`).
   */
  id: string;
  correlationId: string;
  /**
   * The account (seller or team owner) whose log holds the event.
   */
  userId?: string | null;
  /**
   * Who acted when it was a person; null for rules, jobs and the system.
   */
  actorUserId?: string | null;
  actorDisplayName?: string | null;
  /**
   * The cause class (D4): person, rule, sale, bulk, schedule, app, system; or Watchtower's own type word.
   */
  actorType?: string | null;
  oauthAppId?: string | null;
  source: string;
  category: string;
  action: string;
  platform?: string | null;
  track?: string | null;
  accountSlot?: number | null;
  /**
   * The event's subject (Watchtower `targets[0]`), when it has one.
   */
  targetType?: string | null;
  targetId?: string | null;
  status: string;
  httpStatus?: number | null;
  errorClass?: string | null;
  errorMessage?: string | null;
  latencyMs?: number | null;
  visibility: ListActionLogItemVisibilityEnum;
  /**
   * The bulk job or rule run this event is part of (D10).
   */
  parentEventId?: string | null;
  detail?: ListActionLogItemDetail | null;
  /**
   * Free-form summaries for support (`metadata.debug`; request/result summaries on older events). Not for display.
   */
  debug?: { [key: string]: any; } | null;
  /**
   * Legacy free-form metadata of events written before `detail` existed.
   */
  metadata?: { [key: string]: any; } | null;
  /**
   * Watchtower `coalesced.count` on a coalesced summary event (D10).
   */
  coalescedCount?: number | null;
  createdAt: Date;
  finishedAt?: Date | null;
  view: ListActionLogItemView;
}

export enum ListActionLogItemVisibilityEnum {
  Seller = 'seller',
  Internal = 'internal'
}

export function ListActionLogItemFromJSON(json: any): ListActionLogItem {
  return ListActionLogItemFromJSONTyped(json, false);
}

export function ListActionLogItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListActionLogItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'correlationId': json['correlationId'],
    'userId': !exists(json, 'userId') ? undefined : json['userId'],
    'actorUserId': !exists(json, 'actorUserId') ? undefined : json['actorUserId'],
    'actorDisplayName': !exists(json, 'actorDisplayName') ? undefined : json['actorDisplayName'],
    'actorType': !exists(json, 'actorType') ? undefined : json['actorType'],
    'oauthAppId': !exists(json, 'oauthAppId') ? undefined : json['oauthAppId'],
    'source': json['source'],
    'category': json['category'],
    'action': json['action'],
    'platform': !exists(json, 'platform') ? undefined : json['platform'],
    'track': !exists(json, 'track') ? undefined : json['track'],
    'accountSlot': !exists(json, 'accountSlot') ? undefined : json['accountSlot'],
    'targetType': !exists(json, 'targetType') ? undefined : json['targetType'],
    'targetId': !exists(json, 'targetId') ? undefined : json['targetId'],
    'status': json['status'],
    'httpStatus': !exists(json, 'httpStatus') ? undefined : json['httpStatus'],
    'errorClass': !exists(json, 'errorClass') ? undefined : json['errorClass'],
    'errorMessage': !exists(json, 'errorMessage') ? undefined : json['errorMessage'],
    'latencyMs': !exists(json, 'latencyMs') ? undefined : json['latencyMs'],
    'visibility': json['visibility'],
    'parentEventId': !exists(json, 'parentEventId') ? undefined : json['parentEventId'],
    'detail': !exists(json, 'detail') ? undefined : ListActionLogItemDetailFromJSON(json['detail']),
    'debug': !exists(json, 'debug') ? undefined : json['debug'],
    'metadata': !exists(json, 'metadata') ? undefined : json['metadata'],
    'coalescedCount': !exists(json, 'coalescedCount') ? undefined : json['coalescedCount'],
    'createdAt': (new Date(json['createdAt'])),
    'finishedAt': !exists(json, 'finishedAt') ? undefined : (json['finishedAt'] === null ? null : new Date(json['finishedAt'])),
    'view': ListActionLogItemViewFromJSON(json['view']),
  };
}

export function ListActionLogItemToJSON(value?: ListActionLogItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'correlationId': value.correlationId,
    'userId': value.userId,
    'actorUserId': value.actorUserId,
    'actorDisplayName': value.actorDisplayName,
    'actorType': value.actorType,
    'oauthAppId': value.oauthAppId,
    'source': value.source,
    'category': value.category,
    'action': value.action,
    'platform': value.platform,
    'track': value.track,
    'accountSlot': value.accountSlot,
    'targetType': value.targetType,
    'targetId': value.targetId,
    'status': value.status,
    'httpStatus': value.httpStatus,
    'errorClass': value.errorClass,
    'errorMessage': value.errorMessage,
    'latencyMs': value.latencyMs,
    'visibility': value.visibility,
    'parentEventId': value.parentEventId,
    'detail': ListActionLogItemDetailToJSON(value.detail),
    'debug': value.debug,
    'metadata': value.metadata,
    'coalescedCount': value.coalescedCount,
    'createdAt': (value.createdAt.toISOString()),
    'finishedAt': value.finishedAt === undefined ? undefined : (value.finishedAt === null ? null : value.finishedAt.toISOString()),
    'view': ListActionLogItemViewToJSON(value.view),
  };
}

