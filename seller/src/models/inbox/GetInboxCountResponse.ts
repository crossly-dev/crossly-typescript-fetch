import { exists, mapValues } from '../../runtime.ts';
import {
  GetInboxCountResponseNeedsReply,
  GetInboxCountResponseNeedsReplyFromJSON,
  GetInboxCountResponseNeedsReplyFromJSONTyped,
  GetInboxCountResponseNeedsReplyToJSON,
} from './GetInboxCountResponseNeedsReply.ts';
import {
  GetInboxCountResponseTriage,
  GetInboxCountResponseTriageFromJSON,
  GetInboxCountResponseTriageFromJSONTyped,
  GetInboxCountResponseTriageToJSON,
} from './GetInboxCountResponseTriage.ts';
import {
  GetInboxCountResponseUnread,
  GetInboxCountResponseUnreadFromJSON,
  GetInboxCountResponseUnreadFromJSONTyped,
  GetInboxCountResponseUnreadToJSON,
} from './GetInboxCountResponseUnread.ts';

export interface GetInboxCountResponse {
  unread: GetInboxCountResponseUnread;
  needsReply: GetInboxCountResponseNeedsReply;
  /**
   * Live offers (open, not past their deadline).
   */
  openOffers: number;
  triage: GetInboxCountResponseTriage;
}

export function GetInboxCountResponseFromJSON(json: any): GetInboxCountResponse {
  return GetInboxCountResponseFromJSONTyped(json, false);
}

export function GetInboxCountResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetInboxCountResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'unread': GetInboxCountResponseUnreadFromJSON(json['unread']),
    'needsReply': GetInboxCountResponseNeedsReplyFromJSON(json['needsReply']),
    'openOffers': json['openOffers'],
    'triage': GetInboxCountResponseTriageFromJSON(json['triage']),
  };
}

export function GetInboxCountResponseToJSON(value?: GetInboxCountResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'unread': GetInboxCountResponseUnreadToJSON(value.unread),
    'needsReply': GetInboxCountResponseNeedsReplyToJSON(value.needsReply),
    'openOffers': value.openOffers,
    'triage': GetInboxCountResponseTriageToJSON(value.triage),
  };
}

