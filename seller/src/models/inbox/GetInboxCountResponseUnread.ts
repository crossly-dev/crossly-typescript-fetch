import { exists, mapValues } from '../../runtime.ts';
export interface GetInboxCountResponseUnread {
  conversations: number;
  offers: number;
  total: number;
}

export function GetInboxCountResponseUnreadFromJSON(json: any): GetInboxCountResponseUnread {
  return GetInboxCountResponseUnreadFromJSONTyped(json, false);
}

export function GetInboxCountResponseUnreadFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetInboxCountResponseUnread {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'conversations': json['conversations'],
    'offers': json['offers'],
    'total': json['total'],
  };
}

export function GetInboxCountResponseUnreadToJSON(value?: GetInboxCountResponseUnread | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'conversations': value.conversations,
    'offers': value.offers,
    'total': value.total,
  };
}

