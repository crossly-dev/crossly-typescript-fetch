import { exists, mapValues } from '../../runtime.ts';
export interface GetStorefrontRequirementResponseDataRequirements {
  id: GetStorefrontRequirementResponseDataRequirementsIdEnum;
  label: string;
  url: string;
}

export enum GetStorefrontRequirementResponseDataRequirementsIdEnum {
  Payouts = 'payouts',
  ReturnPolicy = 'return_policy',
  ShipFrom = 'ship_from',
  ShippingPolicy = 'shipping_policy'
}

export function GetStorefrontRequirementResponseDataRequirementsFromJSON(json: any): GetStorefrontRequirementResponseDataRequirements {
  return GetStorefrontRequirementResponseDataRequirementsFromJSONTyped(json, false);
}

export function GetStorefrontRequirementResponseDataRequirementsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetStorefrontRequirementResponseDataRequirements {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'label': json['label'],
    'url': json['url'],
  };
}

export function GetStorefrontRequirementResponseDataRequirementsToJSON(value?: GetStorefrontRequirementResponseDataRequirements | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'label': value.label,
    'url': value.url,
  };
}

