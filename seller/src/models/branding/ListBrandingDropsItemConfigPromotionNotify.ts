import { exists, mapValues } from '../../runtime.ts';
export interface ListBrandingDropsItemConfigPromotionNotify {
  followers: boolean;
  subscribers: boolean;
  email: boolean;
  push: boolean;
}

export function ListBrandingDropsItemConfigPromotionNotifyFromJSON(json: any): ListBrandingDropsItemConfigPromotionNotify {
  return ListBrandingDropsItemConfigPromotionNotifyFromJSONTyped(json, false);
}

export function ListBrandingDropsItemConfigPromotionNotifyFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBrandingDropsItemConfigPromotionNotify {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'followers': json['followers'],
    'subscribers': json['subscribers'],
    'email': json['email'],
    'push': json['push'],
  };
}

export function ListBrandingDropsItemConfigPromotionNotifyToJSON(value?: ListBrandingDropsItemConfigPromotionNotify | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'followers': value.followers,
    'subscribers': value.subscribers,
    'email': value.email,
    'push': value.push,
  };
}

