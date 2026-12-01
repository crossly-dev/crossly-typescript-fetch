import { exists, mapValues } from '../../runtime.ts';
export interface CreateCbxRedemptionQuoteResponseData {
  serviceKind: CreateCbxRedemptionQuoteResponseDataServiceKindEnum;
  label: string;
  listPriceCents: number;
  chargedCents: number;
  discountBps: number;
  baseUnits: string;
  centsPerToken: number;
}

export enum CreateCbxRedemptionQuoteResponseDataServiceKindEnum {
  Grading = 'grading',
  Authentication = 'authentication',
  Subscription = 'subscription'
}

export function CreateCbxRedemptionQuoteResponseDataFromJSON(json: any): CreateCbxRedemptionQuoteResponseData {
  return CreateCbxRedemptionQuoteResponseDataFromJSONTyped(json, false);
}

export function CreateCbxRedemptionQuoteResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxRedemptionQuoteResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'serviceKind': json['serviceKind'],
    'label': json['label'],
    'listPriceCents': json['listPriceCents'],
    'chargedCents': json['chargedCents'],
    'discountBps': json['discountBps'],
    'baseUnits': json['baseUnits'],
    'centsPerToken': json['centsPerToken'],
  };
}

export function CreateCbxRedemptionQuoteResponseDataToJSON(value?: CreateCbxRedemptionQuoteResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'serviceKind': value.serviceKind,
    'label': value.label,
    'listPriceCents': value.listPriceCents,
    'chargedCents': value.chargedCents,
    'discountBps': value.discountBps,
    'baseUnits': value.baseUnits,
    'centsPerToken': value.centsPerToken,
  };
}

