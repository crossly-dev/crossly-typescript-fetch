import { exists, mapValues } from '../../runtime.ts';
/**
 * Pay over time instead (layaway at the normal checkout): deposit + installments.
 */
export interface CreateBuyerAgentSessionActResponseQuoteLayaway {
  depositCents: number;
  installmentCents: number;
  installments: number;
  days: number;
}

export function CreateBuyerAgentSessionActResponseQuoteLayawayFromJSON(json: any): CreateBuyerAgentSessionActResponseQuoteLayaway {
  return CreateBuyerAgentSessionActResponseQuoteLayawayFromJSONTyped(json, false);
}

export function CreateBuyerAgentSessionActResponseQuoteLayawayFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerAgentSessionActResponseQuoteLayaway {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'depositCents': json['depositCents'],
    'installmentCents': json['installmentCents'],
    'installments': json['installments'],
    'days': json['days'],
  };
}

export function CreateBuyerAgentSessionActResponseQuoteLayawayToJSON(value?: CreateBuyerAgentSessionActResponseQuoteLayaway | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'depositCents': value.depositCents,
    'installmentCents': value.installmentCents,
    'installments': value.installments,
    'days': value.days,
  };
}

