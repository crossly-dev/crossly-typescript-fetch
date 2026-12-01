import { exists, mapValues } from '../../runtime.ts';
export interface BuyerWholesaleOrderSheetResponseDataLinesTerms {
  moq: number;
  casePack: number;
  maxPerOrder?: number | null;
  leadTimeDays?: number | null;
  backorder: string;
  restockEta?: string | null;
}

export function BuyerWholesaleOrderSheetResponseDataLinesTermsFromJSON(json: any): BuyerWholesaleOrderSheetResponseDataLinesTerms {
  return BuyerWholesaleOrderSheetResponseDataLinesTermsFromJSONTyped(json, false);
}

export function BuyerWholesaleOrderSheetResponseDataLinesTermsFromJSONTyped(json: any, ignoreDiscriminator: boolean): BuyerWholesaleOrderSheetResponseDataLinesTerms {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'moq': json['moq'],
    'casePack': json['casePack'],
    'maxPerOrder': !exists(json, 'maxPerOrder') ? undefined : json['maxPerOrder'],
    'leadTimeDays': !exists(json, 'leadTimeDays') ? undefined : json['leadTimeDays'],
    'backorder': json['backorder'],
    'restockEta': !exists(json, 'restockEta') ? undefined : json['restockEta'],
  };
}

export function BuyerWholesaleOrderSheetResponseDataLinesTermsToJSON(value?: BuyerWholesaleOrderSheetResponseDataLinesTerms | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'moq': value.moq,
    'casePack': value.casePack,
    'maxPerOrder': value.maxPerOrder,
    'leadTimeDays': value.leadTimeDays,
    'backorder': value.backorder,
    'restockEta': value.restockEta,
  };
}

