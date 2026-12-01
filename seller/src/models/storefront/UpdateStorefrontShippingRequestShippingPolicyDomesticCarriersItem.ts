export enum UpdateStorefrontShippingRequestShippingPolicyDomesticCarriersItem {
  Usps = 'USPS',
  Ups = 'UPS',
  FedEx = 'FedEx',
  Dhl = 'DHL'
}

export function UpdateStorefrontShippingRequestShippingPolicyDomesticCarriersItemFromJSON(json: any): UpdateStorefrontShippingRequestShippingPolicyDomesticCarriersItem {
  return UpdateStorefrontShippingRequestShippingPolicyDomesticCarriersItemFromJSONTyped(json, false);
}

export function UpdateStorefrontShippingRequestShippingPolicyDomesticCarriersItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateStorefrontShippingRequestShippingPolicyDomesticCarriersItem {
  return json as UpdateStorefrontShippingRequestShippingPolicyDomesticCarriersItem;
}

export function UpdateStorefrontShippingRequestShippingPolicyDomesticCarriersItemToJSON(value?: UpdateStorefrontShippingRequestShippingPolicyDomesticCarriersItem | null): any {
  return value as any;
}

