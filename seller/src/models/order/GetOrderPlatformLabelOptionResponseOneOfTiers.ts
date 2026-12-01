import { exists, mapValues } from '../../runtime.ts';
export interface GetOrderPlatformLabelOptionResponseOneOfTiers {
  oz: number;
  label: string;
  chargeUsd: number;
}

export function GetOrderPlatformLabelOptionResponseOneOfTiersFromJSON(json: any): GetOrderPlatformLabelOptionResponseOneOfTiers {
  return GetOrderPlatformLabelOptionResponseOneOfTiersFromJSONTyped(json, false);
}

export function GetOrderPlatformLabelOptionResponseOneOfTiersFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetOrderPlatformLabelOptionResponseOneOfTiers {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'oz': json['oz'],
    'label': json['label'],
    'chargeUsd': json['chargeUsd'],
  };
}

export function GetOrderPlatformLabelOptionResponseOneOfTiersToJSON(value?: GetOrderPlatformLabelOptionResponseOneOfTiers | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'oz': value.oz,
    'label': value.label,
    'chargeUsd': value.chargeUsd,
  };
}

