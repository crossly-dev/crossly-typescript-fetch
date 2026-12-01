import { exists, mapValues } from '../../runtime.ts';
export interface IntegrationNotionResponseDataParentPage {
  id: string;
  title?: string | null;
  url?: string | null;
}

export function IntegrationNotionResponseDataParentPageFromJSON(json: any): IntegrationNotionResponseDataParentPage {
  return IntegrationNotionResponseDataParentPageFromJSONTyped(json, false);
}

export function IntegrationNotionResponseDataParentPageFromJSONTyped(json: any, ignoreDiscriminator: boolean): IntegrationNotionResponseDataParentPage {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'title': !exists(json, 'title') ? undefined : json['title'],
    'url': !exists(json, 'url') ? undefined : json['url'],
  };
}

export function IntegrationNotionResponseDataParentPageToJSON(value?: IntegrationNotionResponseDataParentPage | null): any {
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
  };
}

