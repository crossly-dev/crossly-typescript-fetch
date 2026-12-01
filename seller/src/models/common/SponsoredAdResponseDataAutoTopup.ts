import { exists, mapValues } from '../../runtime.ts';
export interface SponsoredAdResponseDataAutoTopup {
  enabled: boolean;
  thresholdCents: number;
  amountCents: number;
  hasPaymentMethod: boolean;
}

export function SponsoredAdResponseDataAutoTopupFromJSON(json: any): SponsoredAdResponseDataAutoTopup {
  return SponsoredAdResponseDataAutoTopupFromJSONTyped(json, false);
}

export function SponsoredAdResponseDataAutoTopupFromJSONTyped(json: any, ignoreDiscriminator: boolean): SponsoredAdResponseDataAutoTopup {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'enabled': json['enabled'],
    'thresholdCents': json['thresholdCents'],
    'amountCents': json['amountCents'],
    'hasPaymentMethod': json['hasPaymentMethod'],
  };
}

export function SponsoredAdResponseDataAutoTopupToJSON(value?: SponsoredAdResponseDataAutoTopup | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'enabled': value.enabled,
    'thresholdCents': value.thresholdCents,
    'amountCents': value.amountCents,
    'hasPaymentMethod': value.hasPaymentMethod,
  };
}

