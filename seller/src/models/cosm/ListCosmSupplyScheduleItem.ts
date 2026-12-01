import { exists, mapValues } from '../../runtime.ts';
export interface ListCosmSupplyScheduleItem {
  cumulativeMintedAtLeast: string;
  rateMultiplierBps: number;
  label: string;
}

export function ListCosmSupplyScheduleItemFromJSON(json: any): ListCosmSupplyScheduleItem {
  return ListCosmSupplyScheduleItemFromJSONTyped(json, false);
}

export function ListCosmSupplyScheduleItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListCosmSupplyScheduleItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'cumulativeMintedAtLeast': json['cumulativeMintedAtLeast'],
    'rateMultiplierBps': json['rateMultiplierBps'],
    'label': json['label'],
  };
}

export function ListCosmSupplyScheduleItemToJSON(value?: ListCosmSupplyScheduleItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'cumulativeMintedAtLeast': value.cumulativeMintedAtLeast,
    'rateMultiplierBps': value.rateMultiplierBps,
    'label': value.label,
  };
}

