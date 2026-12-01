import { exists, mapValues } from '../../runtime.ts';
export interface CreateOrderPickupLabelRequest {
  allowSecondLabel?: boolean;
}

export function CreateOrderPickupLabelRequestFromJSON(json: any): CreateOrderPickupLabelRequest {
  return CreateOrderPickupLabelRequestFromJSONTyped(json, false);
}

export function CreateOrderPickupLabelRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOrderPickupLabelRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'allowSecondLabel': !exists(json, 'allowSecondLabel') ? undefined : json['allowSecondLabel'],
  };
}

export function CreateOrderPickupLabelRequestToJSON(value?: CreateOrderPickupLabelRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'allowSecondLabel': value.allowSecondLabel,
  };
}

