import { exists, mapValues } from '../../runtime.ts';
export interface CreateBrandingDropPublishResponseDataConfigLimits {
  botProtection: { [key: string]: any; };
  cartHoldMinutes: number;
  perBuyer?: number | null;
  perHousehold?: number | null;
  perPaymentMethod?: number | null;
}

export function CreateBrandingDropPublishResponseDataConfigLimitsFromJSON(json: any): CreateBrandingDropPublishResponseDataConfigLimits {
  return CreateBrandingDropPublishResponseDataConfigLimitsFromJSONTyped(json, false);
}

export function CreateBrandingDropPublishResponseDataConfigLimitsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBrandingDropPublishResponseDataConfigLimits {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'botProtection': json['botProtection'],
    'cartHoldMinutes': json['cartHoldMinutes'],
    'perBuyer': !exists(json, 'perBuyer') ? undefined : json['perBuyer'],
    'perHousehold': !exists(json, 'perHousehold') ? undefined : json['perHousehold'],
    'perPaymentMethod': !exists(json, 'perPaymentMethod') ? undefined : json['perPaymentMethod'],
  };
}

export function CreateBrandingDropPublishResponseDataConfigLimitsToJSON(value?: CreateBrandingDropPublishResponseDataConfigLimits | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'botProtection': value.botProtection,
    'cartHoldMinutes': value.cartHoldMinutes,
    'perBuyer': value.perBuyer,
    'perHousehold': value.perHousehold,
    'perPaymentMethod': value.perPaymentMethod,
  };
}

