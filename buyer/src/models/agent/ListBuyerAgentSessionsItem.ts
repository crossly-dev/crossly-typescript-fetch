import { exists, mapValues } from '../../runtime.ts';
export interface ListBuyerAgentSessionsItem {
  id: string;
  title?: string | null;
  turnCount: number;
  updatedAt: Date;
}

export function ListBuyerAgentSessionsItemFromJSON(json: any): ListBuyerAgentSessionsItem {
  return ListBuyerAgentSessionsItemFromJSONTyped(json, false);
}

export function ListBuyerAgentSessionsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerAgentSessionsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'title': !exists(json, 'title') ? undefined : json['title'],
    'turnCount': json['turnCount'],
    'updatedAt': (new Date(json['updatedAt'])),
  };
}

export function ListBuyerAgentSessionsItemToJSON(value?: ListBuyerAgentSessionsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'title': value.title,
    'turnCount': value.turnCount,
    'updatedAt': (value.updatedAt.toISOString()),
  };
}

