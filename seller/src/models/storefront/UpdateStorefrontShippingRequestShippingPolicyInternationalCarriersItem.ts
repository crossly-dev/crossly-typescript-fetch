export enum UpdateStorefrontShippingRequestShippingPolicyInternationalCarriersItem {
  Usps = 'USPS',
  Ups = 'UPS',
  FedEx = 'FedEx',
  Dhl = 'DHL'
}

export function UpdateStorefrontShippingRequestShippingPolicyInternationalCarriersItemFromJSON(json: any): UpdateStorefrontShippingRequestShippingPolicyInternationalCarriersItem {
  return UpdateStorefrontShippingRequestShippingPolicyInternationalCarriersItemFromJSONTyped(json, false);
}

export function UpdateStorefrontShippingRequestShippingPolicyInternationalCarriersItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateStorefrontShippingRequestShippingPolicyInternationalCarriersItem {
  return json as UpdateStorefrontShippingRequestShippingPolicyInternationalCarriersItem;
}

export function UpdateStorefrontShippingRequestShippingPolicyInternationalCarriersItemToJSON(value?: UpdateStorefrontShippingRequestShippingPolicyInternationalCarriersItem | null): any {
  return value as any;
}

