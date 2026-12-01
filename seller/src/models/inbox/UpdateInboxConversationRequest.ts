import { exists, mapValues } from '../../runtime.ts';
export interface UpdateInboxConversationRequest {
  isRead?: boolean;
  status?: UpdateInboxConversationRequestStatusEnum;
  /**
   * Assign to the owner or an active teammate; null = unassign (team permission inbox.assign).
   */
  assigneeUserId?: string | null;
  /**
   * Snooze until then (at most SNOOZE_MAX_DAYS ahead); null = bring it back now.
   */
  snoozedUntil?: string | null;
}

export enum UpdateInboxConversationRequestStatusEnum {
  Open = 'open',
  Closed = 'closed',
  Replied = 'replied',
  Spam = 'spam'
}

export function UpdateInboxConversationRequestFromJSON(json: any): UpdateInboxConversationRequest {
  return UpdateInboxConversationRequestFromJSONTyped(json, false);
}

export function UpdateInboxConversationRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateInboxConversationRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'isRead': !exists(json, 'isRead') ? undefined : json['isRead'],
    'status': !exists(json, 'status') ? undefined : json['status'],
    'assigneeUserId': !exists(json, 'assigneeUserId') ? undefined : json['assigneeUserId'],
    'snoozedUntil': !exists(json, 'snoozedUntil') ? undefined : json['snoozedUntil'],
  };
}

export function UpdateInboxConversationRequestToJSON(value?: UpdateInboxConversationRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'isRead': value.isRead,
    'status': value.status,
    'assigneeUserId': value.assigneeUserId,
    'snoozedUntil': value.snoozedUntil,
  };
}

