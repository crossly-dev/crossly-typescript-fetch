export enum UpdateWholesaleProfileRequestPaymentTermsOfferedItem {
  Card = 'card',
  NetTerms = 'net_terms'
}

export function UpdateWholesaleProfileRequestPaymentTermsOfferedItemFromJSON(json: any): UpdateWholesaleProfileRequestPaymentTermsOfferedItem {
  return UpdateWholesaleProfileRequestPaymentTermsOfferedItemFromJSONTyped(json, false);
}

export function UpdateWholesaleProfileRequestPaymentTermsOfferedItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWholesaleProfileRequestPaymentTermsOfferedItem {
  return json as UpdateWholesaleProfileRequestPaymentTermsOfferedItem;
}

export function UpdateWholesaleProfileRequestPaymentTermsOfferedItemToJSON(value?: UpdateWholesaleProfileRequestPaymentTermsOfferedItem | null): any {
  return value as any;
}

