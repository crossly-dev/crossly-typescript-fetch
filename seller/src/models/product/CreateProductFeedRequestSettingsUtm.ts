import { exists, mapValues } from '../../runtime.ts';
export interface CreateProductFeedRequestSettingsUtm {
  enabled?: boolean;
  source?: string | null;
  medium?: string | null;
  campaign?: string | null;
  content?: string | null;
  term?: string | null;
}

export function CreateProductFeedRequestSettingsUtmFromJSON(json: any): CreateProductFeedRequestSettingsUtm {
  return CreateProductFeedRequestSettingsUtmFromJSONTyped(json, false);
}

export function CreateProductFeedRequestSettingsUtmFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateProductFeedRequestSettingsUtm {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'enabled': !exists(json, 'enabled') ? undefined : json['enabled'],
    'source': !exists(json, 'source') ? undefined : json['source'],
    'medium': !exists(json, 'medium') ? undefined : json['medium'],
    'campaign': !exists(json, 'campaign') ? undefined : json['campaign'],
    'content': !exists(json, 'content') ? undefined : json['content'],
    'term': !exists(json, 'term') ? undefined : json['term'],
  };
}

export function CreateProductFeedRequestSettingsUtmToJSON(value?: CreateProductFeedRequestSettingsUtm | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'enabled': value.enabled,
    'source': value.source,
    'medium': value.medium,
    'campaign': value.campaign,
    'content': value.content,
    'term': value.term,
  };
}

