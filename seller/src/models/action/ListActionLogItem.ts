import { exists } from '../../runtime.ts';
import { ListActionLogItemDetail, ListActionLogItemDetailFromJSON, ListActionLogItemDetailToJSON } from './ListActionLogItemDetail.ts';
import { ListActionLogItemView, ListActionLogItemViewFromJSON, ListActionLogItemViewToJSON } from './ListActionLogItemView.ts';
export interface ListActionLogItem {
	/** The Crossly event id (Watchtower `idempotency_key` / `metadata.crossly_event_id`). */
	id: string;
	correlationId: string;
	/** The account (seller or team owner) whose log holds the event. */
	userId?: string | null;
	/** Who acted when it was a person; null for rules, jobs and the system. */
	actorUserId?: string | null;
	actorDisplayName?: string | null;
	/** The cause class (D4): person, rule, sale, bulk, schedule, app, system; or Watchtower's own type word. */
	actorType?: string | null;
	oauthAppId?: string | null;
	source: string;
	category: string;
	action: string;
	platform?: string | null;
	track?: string | null;
	accountSlot?: number | null;
	/** The event's subject (Watchtower `targets[0]`), when it has one. */
	targetType?: string | null;
	targetId?: string | null;
	status: string;
	httpStatus?: number | null;
	errorClass?: string | null;
	errorMessage?: string | null;
	latencyMs?: number | null;
	visibility: ListActionLogItemVisibilityEnum;
	/** The bulk job or rule run this event is part of (D10). */
	parentEventId?: string | null;
	detail?: ListActionLogItemDetail | null;
	/** Free-form summaries for support (`metadata.debug`; request/result summaries on older events). Not for display. */
	debug?: { [key: string]: any; } | null;
	/** Legacy free-form metadata of events written before `detail` existed. */
	metadata?: { [key: string]: any; } | null;
	/** Watchtower `coalesced.count` on a coalesced summary event (D10). */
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
	if (json == null) return json;
	return {
		'id': json['id'],
		'correlationId': json['correlationId'],
		'userId': json['userId'] ?? undefined,
		'actorUserId': json['actorUserId'] ?? undefined,
		'actorDisplayName': json['actorDisplayName'] ?? undefined,
		'actorType': json['actorType'] ?? undefined,
		'oauthAppId': json['oauthAppId'] ?? undefined,
		'source': json['source'],
		'category': json['category'],
		'action': json['action'],
		'platform': json['platform'] ?? undefined,
		'track': json['track'] ?? undefined,
		'accountSlot': json['accountSlot'] ?? undefined,
		'targetType': json['targetType'] ?? undefined,
		'targetId': json['targetId'] ?? undefined,
		'status': json['status'],
		'httpStatus': json['httpStatus'] ?? undefined,
		'errorClass': json['errorClass'] ?? undefined,
		'errorMessage': json['errorMessage'] ?? undefined,
		'latencyMs': json['latencyMs'] ?? undefined,
		'visibility': json['visibility'],
		'parentEventId': json['parentEventId'] ?? undefined,
		'detail': !exists(json, 'detail') ? undefined : ListActionLogItemDetailFromJSON(json['detail']),
		'debug': json['debug'] ?? undefined,
		'metadata': json['metadata'] ?? undefined,
		'coalescedCount': json['coalescedCount'] ?? undefined,
		'createdAt': (new Date(json['createdAt'])),
		'finishedAt': !exists(json, 'finishedAt') ? undefined : (json['finishedAt'] === null ? null : new Date(json['finishedAt'])),
		'view': ListActionLogItemViewFromJSON(json['view']),
	};
}
export function ListActionLogItemToJSON(value?: ListActionLogItem | null): any {
	if (value == null) return value;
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
