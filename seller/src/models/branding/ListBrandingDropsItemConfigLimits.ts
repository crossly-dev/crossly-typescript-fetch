import { exists, mapValues } from '../../runtime.ts';
import {
  ListBrandingDropsItemConfigLimitsBotProtection,
  ListBrandingDropsItemConfigLimitsBotProtectionFromJSON,
  ListBrandingDropsItemConfigLimitsBotProtectionFromJSONTyped,
  ListBrandingDropsItemConfigLimitsBotProtectionToJSON,
} from './ListBrandingDropsItemConfigLimitsBotProtection.ts';

export interface ListBrandingDropsItemConfigLimits {
  botProtection: ListBrandingDropsItemConfigLimitsBotProtection;
  cartHoldMinutes: number;
  perBuyer?: number | null;
  perHousehold?: number | null;
  perPaymentMethod?: number | null;
}

export function ListBrandingDropsItemConfigLimitsFromJSON(json: any): ListBrandingDropsItemConfigLimits {
  return ListBrandingDropsItemConfigLimitsFromJSONTyped(json, false);
}

export function ListBrandingDropsItemConfigLimitsFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBrandingDropsItemConfigLimits {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'botProtection': ListBrandingDropsItemConfigLimitsBotProtectionFromJSON(json['botProtection']),
    'cartHoldMinutes': json['cartHoldMinutes'],
    'perBuyer': !exists(json, 'perBuyer') ? undefined : json['perBuyer'],
    'perHousehold': !exists(json, 'perHousehold') ? undefined : json['perHousehold'],
    'perPaymentMethod': !exists(json, 'perPaymentMethod') ? undefined : json['perPaymentMethod'],
  };
}

export function ListBrandingDropsItemConfigLimitsToJSON(value?: ListBrandingDropsItemConfigLimits | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'botProtection': ListBrandingDropsItemConfigLimitsBotProtectionToJSON(value.botProtection),
    'cartHoldMinutes': value.cartHoldMinutes,
    'perBuyer': value.perBuyer,
    'perHousehold': value.perHousehold,
    'perPaymentMethod': value.perPaymentMethod,
  };
}

