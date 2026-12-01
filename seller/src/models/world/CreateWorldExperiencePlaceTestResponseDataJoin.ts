import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldExperiencePlaceTestResponseDataJoin {
  status: string;
  serverId: string;
  experienceId: string;
  placeId: string;
  region: string;
  url?: string;
  ticket?: string;
  ticketExpiresAt?: string;
  protocolVersion?: number;
  subprotocol?: string;
  reason: string;
  retryAfterMs?: number;
}

export function CreateWorldExperiencePlaceTestResponseDataJoinFromJSON(json: any): CreateWorldExperiencePlaceTestResponseDataJoin {
  return CreateWorldExperiencePlaceTestResponseDataJoinFromJSONTyped(json, false);
}

export function CreateWorldExperiencePlaceTestResponseDataJoinFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperiencePlaceTestResponseDataJoin {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'status': json['status'],
    'serverId': json['serverId'],
    'experienceId': json['experienceId'],
    'placeId': json['placeId'],
    'region': json['region'],
    'url': !exists(json, 'url') ? undefined : json['url'],
    'ticket': !exists(json, 'ticket') ? undefined : json['ticket'],
    'ticketExpiresAt': !exists(json, 'ticketExpiresAt') ? undefined : json['ticketExpiresAt'],
    'protocolVersion': !exists(json, 'protocolVersion') ? undefined : json['protocolVersion'],
    'subprotocol': !exists(json, 'subprotocol') ? undefined : json['subprotocol'],
    'reason': json['reason'],
    'retryAfterMs': !exists(json, 'retryAfterMs') ? undefined : json['retryAfterMs'],
  };
}

export function CreateWorldExperiencePlaceTestResponseDataJoinToJSON(value?: CreateWorldExperiencePlaceTestResponseDataJoin | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'status': value.status,
    'serverId': value.serverId,
    'experienceId': value.experienceId,
    'placeId': value.placeId,
    'region': value.region,
    'url': value.url,
    'ticket': value.ticket,
    'ticketExpiresAt': value.ticketExpiresAt,
    'protocolVersion': value.protocolVersion,
    'subprotocol': value.subprotocol,
    'reason': value.reason,
    'retryAfterMs': value.retryAfterMs,
  };
}

