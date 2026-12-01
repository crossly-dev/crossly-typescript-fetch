import { exists, mapValues } from '../../runtime.ts';
export interface ListSpatialEmployeeSessionsItem {
  id: string;
  sceneId: string;
  startedAt: string;
  endedAt?: string | null;
  /**
   * 'disengaged' | 'idle' | 'max_duration' | 'superseded', or null.
   */
  endReason?: string | null;
  /**
   * How many things the employee reacted to. Never billed on.
   */
  engagements: number;
  /**
   * Server-measured. Null while the conversation is still running.
   */
  engagedMs?: number | null;
  billedCents: number;
  burnBaseUnits: string;
  poolBaseUnits: string;
  settledAt?: string | null;
  unpaidReason?: string | null;
}

export function ListSpatialEmployeeSessionsItemFromJSON(json: any): ListSpatialEmployeeSessionsItem {
  return ListSpatialEmployeeSessionsItemFromJSONTyped(json, false);
}

export function ListSpatialEmployeeSessionsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListSpatialEmployeeSessionsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'sceneId': json['sceneId'],
    'startedAt': json['startedAt'],
    'endedAt': !exists(json, 'endedAt') ? undefined : json['endedAt'],
    'endReason': !exists(json, 'endReason') ? undefined : json['endReason'],
    'engagements': json['engagements'],
    'engagedMs': !exists(json, 'engagedMs') ? undefined : json['engagedMs'],
    'billedCents': json['billedCents'],
    'burnBaseUnits': json['burnBaseUnits'],
    'poolBaseUnits': json['poolBaseUnits'],
    'settledAt': !exists(json, 'settledAt') ? undefined : json['settledAt'],
    'unpaidReason': !exists(json, 'unpaidReason') ? undefined : json['unpaidReason'],
  };
}

export function ListSpatialEmployeeSessionsItemToJSON(value?: ListSpatialEmployeeSessionsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'sceneId': value.sceneId,
    'startedAt': value.startedAt,
    'endedAt': value.endedAt,
    'endReason': value.endReason,
    'engagements': value.engagements,
    'engagedMs': value.engagedMs,
    'billedCents': value.billedCents,
    'burnBaseUnits': value.burnBaseUnits,
    'poolBaseUnits': value.poolBaseUnits,
    'settledAt': value.settledAt,
    'unpaidReason': value.unpaidReason,
  };
}

