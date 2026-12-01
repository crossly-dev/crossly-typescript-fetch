import { exists, mapValues } from '../../runtime.ts';
export interface StorefrontResponse3DataDraftPopup {
  enabled: boolean;
  kind: StorefrontResponse3DataDraftPopupKindEnum;
  trigger: StorefrontResponse3DataDraftPopupTriggerEnum;
  delaySeconds: number;
  scrollPercent: number;
  title: string;
  body: string;
  imageUrl?: string | null;
  ctaLabel: string;
  ctaHref: string;
  /**
   * Discount code shown after a signup (from Hub → Discounts).
   */
  discountCode?: string | null;
  showOncePerVisitor: boolean;
}

export enum StorefrontResponse3DataDraftPopupKindEnum {
  Announcement = 'announcement',
  Welcome = 'welcome',
  Newsletter = 'newsletter'
}/**
*/
export enum StorefrontResponse3DataDraftPopupTriggerEnum {
  Delay = 'delay',
  Scroll = 'scroll',
  ExitIntent = 'exit-intent'
}

export function StorefrontResponse3DataDraftPopupFromJSON(json: any): StorefrontResponse3DataDraftPopup {
  return StorefrontResponse3DataDraftPopupFromJSONTyped(json, false);
}

export function StorefrontResponse3DataDraftPopupFromJSONTyped(json: any, ignoreDiscriminator: boolean): StorefrontResponse3DataDraftPopup {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'enabled': json['enabled'],
    'kind': json['kind'],
    'trigger': json['trigger'],
    'delaySeconds': json['delaySeconds'],
    'scrollPercent': json['scrollPercent'],
    'title': json['title'],
    'body': json['body'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
    'ctaLabel': json['ctaLabel'],
    'ctaHref': json['ctaHref'],
    'discountCode': !exists(json, 'discountCode') ? undefined : json['discountCode'],
    'showOncePerVisitor': json['showOncePerVisitor'],
  };
}

export function StorefrontResponse3DataDraftPopupToJSON(value?: StorefrontResponse3DataDraftPopup | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'enabled': value.enabled,
    'kind': value.kind,
    'trigger': value.trigger,
    'delaySeconds': value.delaySeconds,
    'scrollPercent': value.scrollPercent,
    'title': value.title,
    'body': value.body,
    'imageUrl': value.imageUrl,
    'ctaLabel': value.ctaLabel,
    'ctaHref': value.ctaHref,
    'discountCode': value.discountCode,
    'showOncePerVisitor': value.showOncePerVisitor,
  };
}

