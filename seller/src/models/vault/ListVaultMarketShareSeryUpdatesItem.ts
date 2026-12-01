import { exists, mapValues } from '../../runtime.ts';
export interface ListVaultMarketShareSeryUpdatesItem {
  id: string;
  kind: string;
  kindText: string;
  title: string;
  body: string;
  mediaUrl?: string | null;
  holdersOnly: boolean;
  publishedAt: string;
}

export function ListVaultMarketShareSeryUpdatesItemFromJSON(json: any): ListVaultMarketShareSeryUpdatesItem {
  return ListVaultMarketShareSeryUpdatesItemFromJSONTyped(json, false);
}

export function ListVaultMarketShareSeryUpdatesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketShareSeryUpdatesItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'kind': json['kind'],
    'kindText': json['kindText'],
    'title': json['title'],
    'body': json['body'],
    'mediaUrl': !exists(json, 'mediaUrl') ? undefined : json['mediaUrl'],
    'holdersOnly': json['holdersOnly'],
    'publishedAt': json['publishedAt'],
  };
}

export function ListVaultMarketShareSeryUpdatesItemToJSON(value?: ListVaultMarketShareSeryUpdatesItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'kind': value.kind,
    'kindText': value.kindText,
    'title': value.title,
    'body': value.body,
    'mediaUrl': value.mediaUrl,
    'holdersOnly': value.holdersOnly,
    'publishedAt': value.publishedAt,
  };
}

