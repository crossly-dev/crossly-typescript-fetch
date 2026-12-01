import { exists, mapValues } from '../../runtime.ts';
import {
  PassportDraftResponseDataSkipped,
  PassportDraftResponseDataSkippedFromJSON,
  PassportDraftResponseDataSkippedFromJSONTyped,
  PassportDraftResponseDataSkippedToJSON,
} from './PassportDraftResponseDataSkipped.ts';

export interface ListCalendarItem {
  /**
   * `<source>:<sourceId>`, plus the occurrence for repeating things (a workflow fire, a goal period).
   */
  id: string;
  kind: ListCalendarItemKindEnum;
  /**
   * The exact source (`brand_drop`, `auction`, `party`…), finer than the kind.
   */
  source: string;
  /**
   * The id of the row it comes from (the listing, the drop, the workflow…).
   */
  sourceId: string;
  title: string;
  /**
   * ISO 8601. An all-day entry starts at 00:00Z of its first day.
   */
  startsAt: string;
  /**
   * ISO 8601, exclusive. An all-day entry ends at 00:00Z of the day after its last. Null = a moment (or, for a
   * vacation, open-ended).
   */
  endsAt?: string | null;
  allDay: boolean;
  status?: string | null;
  /**
   * The dashboard page that manages it.
   */
  href: string;
  conflict: boolean;
  conflicts: Array<PassportDraftResponseDataSkipped>;
}

export enum ListCalendarItemKindEnum {
  Sale = 'sale',
  ScheduledPublish = 'scheduled_publish',
  Drop = 'drop',
  LiveShow = 'live_show',
  Event = 'event',
  Rental = 'rental',
  WorkflowRun = 'workflow_run',
  Vacation = 'vacation',
  TaxDeadline = 'tax_deadline',
  GoalPeriodEnd = 'goal_period_end'
}

export function ListCalendarItemFromJSON(json: any): ListCalendarItem {
  return ListCalendarItemFromJSONTyped(json, false);
}

export function ListCalendarItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListCalendarItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'kind': json['kind'],
    'source': json['source'],
    'sourceId': json['sourceId'],
    'title': json['title'],
    'startsAt': json['startsAt'],
    'endsAt': !exists(json, 'endsAt') ? undefined : json['endsAt'],
    'allDay': json['allDay'],
    'status': !exists(json, 'status') ? undefined : json['status'],
    'href': json['href'],
    'conflict': json['conflict'],
    'conflicts': ((json['conflicts'] as Array<any>).map(PassportDraftResponseDataSkippedFromJSON)),
  };
}

export function ListCalendarItemToJSON(value?: ListCalendarItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'kind': value.kind,
    'source': value.source,
    'sourceId': value.sourceId,
    'title': value.title,
    'startsAt': value.startsAt,
    'endsAt': value.endsAt,
    'allDay': value.allDay,
    'status': value.status,
    'href': value.href,
    'conflict': value.conflict,
    'conflicts': ((value.conflicts as Array<any>).map(PassportDraftResponseDataSkippedToJSON)),
  };
}

