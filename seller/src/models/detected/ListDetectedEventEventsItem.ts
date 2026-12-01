import { exists, mapValues } from '../../runtime.ts';
import {
  ListDetectedEventEventsItemActions,
  ListDetectedEventEventsItemActionsFromJSON,
  ListDetectedEventEventsItemActionsFromJSONTyped,
  ListDetectedEventEventsItemActionsToJSON,
} from './ListDetectedEventEventsItemActions.ts';
import {
  ListDetectedEventEventsItemGuards,
  ListDetectedEventEventsItemGuardsFromJSON,
  ListDetectedEventEventsItemGuardsFromJSONTyped,
  ListDetectedEventEventsItemGuardsToJSON,
} from './ListDetectedEventEventsItemGuards.ts';
import {
  ListDetectedEventEventsItemPlan,
  ListDetectedEventEventsItemPlanFromJSON,
  ListDetectedEventEventsItemPlanFromJSONTyped,
  ListDetectedEventEventsItemPlanToJSON,
} from './ListDetectedEventEventsItemPlan.ts';
import {
  ListDetectedEventEventsItemReports,
  ListDetectedEventEventsItemReportsFromJSON,
  ListDetectedEventEventsItemReportsFromJSONTyped,
  ListDetectedEventEventsItemReportsToJSON,
} from './ListDetectedEventEventsItemReports.ts';

export interface ListDetectedEventEventsItem {
  id: string;
  status: ListDetectedEventEventsItemStatusEnum;
  ruleId?: string | null;
  ruleName?: string | null;
  reports: Array<ListDetectedEventEventsItemReports>;
  guards: Array<ListDetectedEventEventsItemGuards>;
  plan: Array<ListDetectedEventEventsItemPlan>;
  actions: Array<ListDetectedEventEventsItemActions>;
  canConfirm: boolean;
  canUndo: boolean;
  candidateTitles?: { [key: string]: any; } | null;
  title?: string | null;
  /**
   * A legacy event_policy_decisions row shown in History (read-only, no actions).
   */
  legacy?: boolean | null;
  /**
   * Dismiss on an ask (status dismissed).
   */
  dismissedAt?: string | null;
  /**
   * orders.id the event is about (1460).
   */
  orderId?: string | null;
  /**
   * listings.id (the master listing, not the platform row) the event is about: the event page links to it.
   */
  listingId?: string | null;
  createdAt: string;
}

export enum ListDetectedEventEventsItemStatusEnum {
  Confirmed = 'confirmed',
  Dismissed = 'dismissed',
  Failed = 'failed',
  Acted = 'acted',
  Held = 'held',
  Asked = 'asked',
  Ignored = 'ignored',
  Undone = 'undone'
}

export function ListDetectedEventEventsItemFromJSON(json: any): ListDetectedEventEventsItem {
  return ListDetectedEventEventsItemFromJSONTyped(json, false);
}

export function ListDetectedEventEventsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListDetectedEventEventsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'status': json['status'],
    'ruleId': !exists(json, 'ruleId') ? undefined : json['ruleId'],
    'ruleName': !exists(json, 'ruleName') ? undefined : json['ruleName'],
    'reports': ((json['reports'] as Array<any>).map(ListDetectedEventEventsItemReportsFromJSON)),
    'guards': ((json['guards'] as Array<any>).map(ListDetectedEventEventsItemGuardsFromJSON)),
    'plan': ((json['plan'] as Array<any>).map(ListDetectedEventEventsItemPlanFromJSON)),
    'actions': ((json['actions'] as Array<any>).map(ListDetectedEventEventsItemActionsFromJSON)),
    'canConfirm': json['canConfirm'],
    'canUndo': json['canUndo'],
    'candidateTitles': !exists(json, 'candidateTitles') ? undefined : json['candidateTitles'],
    'title': !exists(json, 'title') ? undefined : json['title'],
    'legacy': !exists(json, 'legacy') ? undefined : json['legacy'],
    'dismissedAt': !exists(json, 'dismissedAt') ? undefined : json['dismissedAt'],
    'orderId': !exists(json, 'orderId') ? undefined : json['orderId'],
    'listingId': !exists(json, 'listingId') ? undefined : json['listingId'],
    'createdAt': json['createdAt'],
  };
}

export function ListDetectedEventEventsItemToJSON(value?: ListDetectedEventEventsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'status': value.status,
    'ruleId': value.ruleId,
    'ruleName': value.ruleName,
    'reports': ((value.reports as Array<any>).map(ListDetectedEventEventsItemReportsToJSON)),
    'guards': ((value.guards as Array<any>).map(ListDetectedEventEventsItemGuardsToJSON)),
    'plan': ((value.plan as Array<any>).map(ListDetectedEventEventsItemPlanToJSON)),
    'actions': ((value.actions as Array<any>).map(ListDetectedEventEventsItemActionsToJSON)),
    'canConfirm': value.canConfirm,
    'canUndo': value.canUndo,
    'candidateTitles': value.candidateTitles,
    'title': value.title,
    'legacy': value.legacy,
    'dismissedAt': value.dismissedAt,
    'orderId': value.orderId,
    'listingId': value.listingId,
    'createdAt': value.createdAt,
  };
}

