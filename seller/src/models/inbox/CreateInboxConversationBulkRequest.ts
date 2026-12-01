import { exists, mapValues } from '../../runtime.ts';
export interface CreateInboxConversationBulkRequest {
  conversationIds: Array<string>;
  action: CreateInboxConversationBulkRequestActionEnum;
  /**
   * assign: the owner or an active teammate.
   */
  assigneeUserId?: string;
  /**
   * snooze: until when.
   */
  snoozedUntil?: string;
}

export enum CreateInboxConversationBulkRequestActionEnum {
  Delete = 'delete',
  MarkRead = 'mark_read',
  MarkUnread = 'mark_unread',
  Assign = 'assign',
  Unassign = 'unassign',
  Snooze = 'snooze',
  Unsnooze = 'unsnooze'
}

export function CreateInboxConversationBulkRequestFromJSON(json: any): CreateInboxConversationBulkRequest {
  return CreateInboxConversationBulkRequestFromJSONTyped(json, false);
}

export function CreateInboxConversationBulkRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateInboxConversationBulkRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'conversationIds': json['conversationIds'],
    'action': json['action'],
    'assigneeUserId': !exists(json, 'assigneeUserId') ? undefined : json['assigneeUserId'],
    'snoozedUntil': !exists(json, 'snoozedUntil') ? undefined : json['snoozedUntil'],
  };
}

export function CreateInboxConversationBulkRequestToJSON(value?: CreateInboxConversationBulkRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'conversationIds': value.conversationIds,
    'action': value.action,
    'assigneeUserId': value.assigneeUserId,
    'snoozedUntil': value.snoozedUntil,
  };
}

