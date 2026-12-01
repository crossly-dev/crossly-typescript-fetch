import { exists, mapValues } from '../../runtime.ts';
export interface ListBrandingDropsItemConfigLimitsBotProtection {
  queue: boolean;
  captcha: boolean;
  ratePerMinute?: number | null;
}

export function ListBrandingDropsItemConfigLimitsBotProtectionFromJSON(json: any): ListBrandingDropsItemConfigLimitsBotProtection {
  return ListBrandingDropsItemConfigLimitsBotProtectionFromJSONTyped(json, false);
}

export function ListBrandingDropsItemConfigLimitsBotProtectionFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBrandingDropsItemConfigLimitsBotProtection {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'queue': json['queue'],
    'captcha': json['captcha'],
    'ratePerMinute': !exists(json, 'ratePerMinute') ? undefined : json['ratePerMinute'],
  };
}

export function ListBrandingDropsItemConfigLimitsBotProtectionToJSON(value?: ListBrandingDropsItemConfigLimitsBotProtection | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'queue': value.queue,
    'captcha': value.captcha,
    'ratePerMinute': value.ratePerMinute,
  };
}

