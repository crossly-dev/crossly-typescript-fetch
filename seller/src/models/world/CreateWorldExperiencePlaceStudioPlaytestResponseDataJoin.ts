import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldExperiencePlaceStudioPlaytestResponseDataJoin {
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

export function CreateWorldExperiencePlaceStudioPlaytestResponseDataJoinFromJSON(json: any): CreateWorldExperiencePlaceStudioPlaytestResponseDataJoin {
  return CreateWorldExperiencePlaceStudioPlaytestResponseDataJoinFromJSONTyped(json, false);
}

export function CreateWorldExperiencePlaceStudioPlaytestResponseDataJoinFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperiencePlaceStudioPlaytestResponseDataJoin {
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

export function CreateWorldExperiencePlaceStudioPlaytestResponseDataJoinToJSON(value?: CreateWorldExperiencePlaceStudioPlaytestResponseDataJoin | null): any {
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

