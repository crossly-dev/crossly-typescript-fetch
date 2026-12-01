import { exists, mapValues } from '../../runtime.ts';
export interface ListAutomationActivityEventsItem {
  id: string;
  /**
   * ISO time the step ran.
   */
  at: string;
  platform?: string | null;
  action: ListAutomationActivityEventsItemActionEnum;
  status: ListAutomationActivityEventsItemStatusEnum;
  count: number;
  listingId?: string | null;
  listingTitle?: string | null;
  /**
   * Who was followed / unfollowed (a marketplace username).
   */
  target?: string | null;
  reason?: string | null;
  reasonLabel?: string | null;
  error?: string | null;
  workflowId?: string | null;
  workflowName?: string | null;
  runId?: string | null;
}

export enum ListAutomationActivityEventsItemActionEnum {
  Relist = 'relist',
  Bump = 'bump',
  OfferSent = 'offer_sent',
  SelfShare = 'self_share',
  CommunityShare = 'community_share',
  PartyShare = 'party_share',
  Follow = 'follow',
  Unfollow = 'unfollow'
}/**
*/
export enum ListAutomationActivityEventsItemStatusEnum {
  Skipped = 'skipped',
  Failed = 'failed',
  Done = 'done'
}

export function ListAutomationActivityEventsItemFromJSON(json: any): ListAutomationActivityEventsItem {
  return ListAutomationActivityEventsItemFromJSONTyped(json, false);
}

export function ListAutomationActivityEventsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListAutomationActivityEventsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'at': json['at'],
    'platform': !exists(json, 'platform') ? undefined : json['platform'],
    'action': json['action'],
    'status': json['status'],
    'count': json['count'],
    'listingId': !exists(json, 'listingId') ? undefined : json['listingId'],
    'listingTitle': !exists(json, 'listingTitle') ? undefined : json['listingTitle'],
    'target': !exists(json, 'target') ? undefined : json['target'],
    'reason': !exists(json, 'reason') ? undefined : json['reason'],
    'reasonLabel': !exists(json, 'reasonLabel') ? undefined : json['reasonLabel'],
    'error': !exists(json, 'error') ? undefined : json['error'],
    'workflowId': !exists(json, 'workflowId') ? undefined : json['workflowId'],
    'workflowName': !exists(json, 'workflowName') ? undefined : json['workflowName'],
    'runId': !exists(json, 'runId') ? undefined : json['runId'],
  };
}

export function ListAutomationActivityEventsItemToJSON(value?: ListAutomationActivityEventsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'at': value.at,
    'platform': value.platform,
    'action': value.action,
    'status': value.status,
    'count': value.count,
    'listingId': value.listingId,
    'listingTitle': value.listingTitle,
    'target': value.target,
    'reason': value.reason,
    'reasonLabel': value.reasonLabel,
    'error': value.error,
    'workflowId': value.workflowId,
    'workflowName': value.workflowName,
    'runId': value.runId,
  };
}

