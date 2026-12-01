import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldWorkEarningResponseDataLines {
  assignmentId: string;
  shiftTitle: string;
  place: string;
  endedAt: string;
  rail: GetWorldWorkEarningResponseDataLinesRailEnum;
  cents?: number | null;
  state: GetWorldWorkEarningResponseDataLinesStateEnum;
  failure?: string | null;
}

export enum GetWorldWorkEarningResponseDataLinesRailEnum {
  Cash = 'cash',
  Cbx = 'cbx',
  Bucks = 'bucks'
}/**
*/
export enum GetWorldWorkEarningResponseDataLinesStateEnum {
  Pending = 'pending',
  Failed = 'failed',
  Paid = 'paid',
  HeldForOnboarding = 'held_for_onboarding'
}

export function GetWorldWorkEarningResponseDataLinesFromJSON(json: any): GetWorldWorkEarningResponseDataLines {
  return GetWorldWorkEarningResponseDataLinesFromJSONTyped(json, false);
}

export function GetWorldWorkEarningResponseDataLinesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldWorkEarningResponseDataLines {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'assignmentId': json['assignmentId'],
    'shiftTitle': json['shiftTitle'],
    'place': json['place'],
    'endedAt': json['endedAt'],
    'rail': json['rail'],
    'cents': !exists(json, 'cents') ? undefined : json['cents'],
    'state': json['state'],
    'failure': !exists(json, 'failure') ? undefined : json['failure'],
  };
}

export function GetWorldWorkEarningResponseDataLinesToJSON(value?: GetWorldWorkEarningResponseDataLines | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'assignmentId': value.assignmentId,
    'shiftTitle': value.shiftTitle,
    'place': value.place,
    'endedAt': value.endedAt,
    'rail': value.rail,
    'cents': value.cents,
    'state': value.state,
    'failure': value.failure,
  };
}

