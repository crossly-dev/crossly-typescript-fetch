import { exists, mapValues } from '../../runtime.ts';
export interface CreateCbxAdCreditPurchaseResponseData {
  creditCents: number;
  baseUnitsPaid: string;
  centsPerToken: number;
  balanceCents: number;
  duplicate: boolean;
}

export function CreateCbxAdCreditPurchaseResponseDataFromJSON(json: any): CreateCbxAdCreditPurchaseResponseData {
  return CreateCbxAdCreditPurchaseResponseDataFromJSONTyped(json, false);
}

export function CreateCbxAdCreditPurchaseResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxAdCreditPurchaseResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'creditCents': json['creditCents'],
    'baseUnitsPaid': json['baseUnitsPaid'],
    'centsPerToken': json['centsPerToken'],
    'balanceCents': json['balanceCents'],
    'duplicate': json['duplicate'],
  };
}

export function CreateCbxAdCreditPurchaseResponseDataToJSON(value?: CreateCbxAdCreditPurchaseResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'creditCents': value.creditCents,
    'baseUnitsPaid': value.baseUnitsPaid,
    'centsPerToken': value.centsPerToken,
    'balanceCents': value.balanceCents,
    'duplicate': value.duplicate,
  };
}

