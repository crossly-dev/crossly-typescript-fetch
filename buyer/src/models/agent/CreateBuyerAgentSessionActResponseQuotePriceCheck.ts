import { exists, mapValues } from '../../runtime.ts';
export interface CreateBuyerAgentSessionActResponseQuotePriceCheck {
  verdict: CreateBuyerAgentSessionActResponseQuotePriceCheckVerdictEnum;
  medianCents: number;
  lowCents: number;
  highCents: number;
  sales: number;
  days: number;
}

export enum CreateBuyerAgentSessionActResponseQuotePriceCheckVerdictEnum {
  Good = 'good',
  Fair = 'fair',
  High = 'high',
  Great = 'great'
}

export function CreateBuyerAgentSessionActResponseQuotePriceCheckFromJSON(json: any): CreateBuyerAgentSessionActResponseQuotePriceCheck {
  return CreateBuyerAgentSessionActResponseQuotePriceCheckFromJSONTyped(json, false);
}

export function CreateBuyerAgentSessionActResponseQuotePriceCheckFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerAgentSessionActResponseQuotePriceCheck {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'verdict': json['verdict'],
    'medianCents': json['medianCents'],
    'lowCents': json['lowCents'],
    'highCents': json['highCents'],
    'sales': json['sales'],
    'days': json['days'],
  };
}

export function CreateBuyerAgentSessionActResponseQuotePriceCheckToJSON(value?: CreateBuyerAgentSessionActResponseQuotePriceCheck | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'verdict': value.verdict,
    'medianCents': value.medianCents,
    'lowCents': value.lowCents,
    'highCents': value.highCents,
    'sales': value.sales,
    'days': value.days,
  };
}

