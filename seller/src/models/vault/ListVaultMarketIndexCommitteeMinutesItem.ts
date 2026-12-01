import { exists, mapValues } from '../../runtime.ts';
import {
  ListVaultMarketIndexCommitteeMinutesItemAttendees,
  ListVaultMarketIndexCommitteeMinutesItemAttendeesFromJSON,
  ListVaultMarketIndexCommitteeMinutesItemAttendeesFromJSONTyped,
  ListVaultMarketIndexCommitteeMinutesItemAttendeesToJSON,
} from './ListVaultMarketIndexCommitteeMinutesItemAttendees.ts';
import {
  ListVaultMarketIndexCommitteeMinutesItemDecisions,
  ListVaultMarketIndexCommitteeMinutesItemDecisionsFromJSON,
  ListVaultMarketIndexCommitteeMinutesItemDecisionsFromJSONTyped,
  ListVaultMarketIndexCommitteeMinutesItemDecisionsToJSON,
} from './ListVaultMarketIndexCommitteeMinutesItemDecisions.ts';

export interface ListVaultMarketIndexCommitteeMinutesItem {
  id: string;
  meetingAt: string;
  kind: ListVaultMarketIndexCommitteeMinutesItemKindEnum;
  quorum: boolean;
  attendees: Array<ListVaultMarketIndexCommitteeMinutesItemAttendees>;
  agenda?: string | null;
  minutes: string;
  decisions: Array<ListVaultMarketIndexCommitteeMinutesItemDecisions>;
  cycleId?: string | null;
  publishedAt?: string | null;
}

export enum ListVaultMarketIndexCommitteeMinutesItemKindEnum {
  Quarterly = 'quarterly',
  AdHoc = 'ad_hoc',
  AnnualReview = 'annual_review'
}

export function ListVaultMarketIndexCommitteeMinutesItemFromJSON(json: any): ListVaultMarketIndexCommitteeMinutesItem {
  return ListVaultMarketIndexCommitteeMinutesItemFromJSONTyped(json, false);
}

export function ListVaultMarketIndexCommitteeMinutesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketIndexCommitteeMinutesItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'meetingAt': json['meetingAt'],
    'kind': json['kind'],
    'quorum': json['quorum'],
    'attendees': ((json['attendees'] as Array<any>).map(ListVaultMarketIndexCommitteeMinutesItemAttendeesFromJSON)),
    'agenda': !exists(json, 'agenda') ? undefined : json['agenda'],
    'minutes': json['minutes'],
    'decisions': ((json['decisions'] as Array<any>).map(ListVaultMarketIndexCommitteeMinutesItemDecisionsFromJSON)),
    'cycleId': !exists(json, 'cycleId') ? undefined : json['cycleId'],
    'publishedAt': !exists(json, 'publishedAt') ? undefined : json['publishedAt'],
  };
}

export function ListVaultMarketIndexCommitteeMinutesItemToJSON(value?: ListVaultMarketIndexCommitteeMinutesItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'meetingAt': value.meetingAt,
    'kind': value.kind,
    'quorum': value.quorum,
    'attendees': ((value.attendees as Array<any>).map(ListVaultMarketIndexCommitteeMinutesItemAttendeesToJSON)),
    'agenda': value.agenda,
    'minutes': value.minutes,
    'decisions': ((value.decisions as Array<any>).map(ListVaultMarketIndexCommitteeMinutesItemDecisionsToJSON)),
    'cycleId': value.cycleId,
    'publishedAt': value.publishedAt,
  };
}

