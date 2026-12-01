import { exists, mapValues } from '../../runtime.ts';
export interface ListWorldConventionMessagesItem {
  id: string;
  from: string;
  fromUserId: string;
  toUserId?: string | null;
  toAll: boolean;
  mine: boolean;
  body: string;
  at: string;
}

export function ListWorldConventionMessagesItemFromJSON(json: any): ListWorldConventionMessagesItem {
  return ListWorldConventionMessagesItemFromJSONTyped(json, false);
}

export function ListWorldConventionMessagesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldConventionMessagesItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'from': json['from'],
    'fromUserId': json['fromUserId'],
    'toUserId': !exists(json, 'toUserId') ? undefined : json['toUserId'],
    'toAll': json['toAll'],
    'mine': json['mine'],
    'body': json['body'],
    'at': json['at'],
  };
}

export function ListWorldConventionMessagesItemToJSON(value?: ListWorldConventionMessagesItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'from': value.from,
    'fromUserId': value.fromUserId,
    'toUserId': value.toUserId,
    'toAll': value.toAll,
    'mine': value.mine,
    'body': value.body,
    'at': value.at,
  };
}

