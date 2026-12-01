import { exists, mapValues } from '../../runtime.ts';
import {
  ListDeveloperAppConformanceRunsItemChecks,
  ListDeveloperAppConformanceRunsItemChecksFromJSON,
  ListDeveloperAppConformanceRunsItemChecksFromJSONTyped,
  ListDeveloperAppConformanceRunsItemChecksToJSON,
} from './ListDeveloperAppConformanceRunsItemChecks.ts';
import {
  ListDeveloperAppConformanceRunsItemCounters,
  ListDeveloperAppConformanceRunsItemCountersFromJSON,
  ListDeveloperAppConformanceRunsItemCountersFromJSONTyped,
  ListDeveloperAppConformanceRunsItemCountersToJSON,
} from './ListDeveloperAppConformanceRunsItemCounters.ts';

export interface ListDeveloperAppConformanceRunsItem {
  phase: ListDeveloperAppConformanceRunsItemPhaseEnum;
  instruction: string;
  mode: ListDeveloperAppConformanceRunsItemModeEnum;
  serverId: string;
  connections: number;
  expiresAt: string;
  checks: Array<ListDeveloperAppConformanceRunsItemChecks>;
  counters: ListDeveloperAppConformanceRunsItemCounters;
  id: string;
  certificationId: string;
  appId: string;
  experienceId: string;
  placeId: string;
  clientVersion: string;
  createdAt: string;
  finishedAt?: string | null;
}

export enum ListDeveloperAppConformanceRunsItemPhaseEnum {
  Expired = 'expired',
  Failed = 'failed',
  Report = 'report',
  Waiting = 'waiting',
  Policy = 'policy',
  Chat = 'chat',
  Movement = 'movement',
  Rejoin = 'rejoin',
  Passed = 'passed',
  Aborted = 'aborted'
}/**
*/
export enum ListDeveloperAppConformanceRunsItemModeEnum {
  Live = 'live',
  Scripted = 'scripted'
}

export function ListDeveloperAppConformanceRunsItemFromJSON(json: any): ListDeveloperAppConformanceRunsItem {
  return ListDeveloperAppConformanceRunsItemFromJSONTyped(json, false);
}

export function ListDeveloperAppConformanceRunsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListDeveloperAppConformanceRunsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'phase': json['phase'],
    'instruction': json['instruction'],
    'mode': json['mode'],
    'serverId': json['serverId'],
    'connections': json['connections'],
    'expiresAt': json['expiresAt'],
    'checks': ((json['checks'] as Array<any>).map(ListDeveloperAppConformanceRunsItemChecksFromJSON)),
    'counters': ListDeveloperAppConformanceRunsItemCountersFromJSON(json['counters']),
    'id': json['id'],
    'certificationId': json['certificationId'],
    'appId': json['appId'],
    'experienceId': json['experienceId'],
    'placeId': json['placeId'],
    'clientVersion': json['clientVersion'],
    'createdAt': json['createdAt'],
    'finishedAt': !exists(json, 'finishedAt') ? undefined : json['finishedAt'],
  };
}

export function ListDeveloperAppConformanceRunsItemToJSON(value?: ListDeveloperAppConformanceRunsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'phase': value.phase,
    'instruction': value.instruction,
    'mode': value.mode,
    'serverId': value.serverId,
    'connections': value.connections,
    'expiresAt': value.expiresAt,
    'checks': ((value.checks as Array<any>).map(ListDeveloperAppConformanceRunsItemChecksToJSON)),
    'counters': ListDeveloperAppConformanceRunsItemCountersToJSON(value.counters),
    'id': value.id,
    'certificationId': value.certificationId,
    'appId': value.appId,
    'experienceId': value.experienceId,
    'placeId': value.placeId,
    'clientVersion': value.clientVersion,
    'createdAt': value.createdAt,
    'finishedAt': value.finishedAt,
  };
}

