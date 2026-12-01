import { exists, mapValues } from '../../runtime.ts';
export interface ListIntegrationNotionPagesItem {
  id: string;
  title: string;
  url?: string | null;
  /**
   * An emoji, or null (file/external icons are not shown).
   */
  icon?: string | null;
}

export function ListIntegrationNotionPagesItemFromJSON(json: any): ListIntegrationNotionPagesItem {
  return ListIntegrationNotionPagesItemFromJSONTyped(json, false);
}

export function ListIntegrationNotionPagesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListIntegrationNotionPagesItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'title': json['title'],
    'url': !exists(json, 'url') ? undefined : json['url'],
    'icon': !exists(json, 'icon') ? undefined : json['icon'],
  };
}

export function ListIntegrationNotionPagesItemToJSON(value?: ListIntegrationNotionPagesItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'title': value.title,
    'url': value.url,
    'icon': value.icon,
  };
}

