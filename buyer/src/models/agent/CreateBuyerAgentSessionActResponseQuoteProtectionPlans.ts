import { exists, mapValues } from '../../runtime.ts';
export interface CreateBuyerAgentSessionActResponseQuoteProtectionPlans {
  planId: string;
  title: string;
  priceCents: number;
  termMonths?: number | null;
}

export function CreateBuyerAgentSessionActResponseQuoteProtectionPlansFromJSON(json: any): CreateBuyerAgentSessionActResponseQuoteProtectionPlans {
  return CreateBuyerAgentSessionActResponseQuoteProtectionPlansFromJSONTyped(json, false);
}

export function CreateBuyerAgentSessionActResponseQuoteProtectionPlansFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerAgentSessionActResponseQuoteProtectionPlans {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'planId': json['planId'],
    'title': json['title'],
    'priceCents': json['priceCents'],
    'termMonths': !exists(json, 'termMonths') ? undefined : json['termMonths'],
  };
}

export function CreateBuyerAgentSessionActResponseQuoteProtectionPlansToJSON(value?: CreateBuyerAgentSessionActResponseQuoteProtectionPlans | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'planId': value.planId,
    'title': value.title,
    'priceCents': value.priceCents,
    'termMonths': value.termMonths,
  };
}

