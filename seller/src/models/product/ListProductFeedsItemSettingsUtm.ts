import { exists, mapValues } from '../../runtime.ts';
/**
 * UTM / tracking parameters added to every item link. Values may use {id}, {sku}, {channel}.
 */
export interface ListProductFeedsItemSettingsUtm {
  enabled?: boolean | null;
  source?: string | null;
  medium?: string | null;
  campaign?: string | null;
  content?: string | null;
  term?: string | null;
}

export function ListProductFeedsItemSettingsUtmFromJSON(json: any): ListProductFeedsItemSettingsUtm {
  return ListProductFeedsItemSettingsUtmFromJSONTyped(json, false);
}

export function ListProductFeedsItemSettingsUtmFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListProductFeedsItemSettingsUtm {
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

export function ListProductFeedsItemSettingsUtmToJSON(value?: ListProductFeedsItemSettingsUtm | null): any {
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

