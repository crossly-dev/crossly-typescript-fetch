import { exists, mapValues } from '../../runtime.ts';
export interface DetectedEventEventResponseDataEvent {
  id: string;
  status: DetectedEventEventResponseDataEventStatusEnum;
  ruleId?: string | null;
  ruleName?: string | null;
  reports: Array<{ [key: string]: any; }>;
  guards: Array<{ [key: string]: any; }>;
  plan: Array<{ [key: string]: any; }>;
  actions: Array<{ [key: string]: any; }>;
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

export enum DetectedEventEventResponseDataEventStatusEnum {
  Confirmed = 'confirmed',
  Dismissed = 'dismissed',
  Failed = 'failed',
  Acted = 'acted',
  Held = 'held',
  Asked = 'asked',
  Ignored = 'ignored',
  Undone = 'undone'
}

export function DetectedEventEventResponseDataEventFromJSON(json: any): DetectedEventEventResponseDataEvent {
  return DetectedEventEventResponseDataEventFromJSONTyped(json, false);
}

export function DetectedEventEventResponseDataEventFromJSONTyped(json: any, ignoreDiscriminator: boolean): DetectedEventEventResponseDataEvent {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'status': json['status'],
    'ruleId': !exists(json, 'ruleId') ? undefined : json['ruleId'],
    'ruleName': !exists(json, 'ruleName') ? undefined : json['ruleName'],
    'reports': json['reports'],
    'guards': json['guards'],
    'plan': json['plan'],
    'actions': json['actions'],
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

export function DetectedEventEventResponseDataEventToJSON(value?: DetectedEventEventResponseDataEvent | null): any {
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
    'reports': value.reports,
    'guards': value.guards,
    'plan': value.plan,
    'actions': value.actions,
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

