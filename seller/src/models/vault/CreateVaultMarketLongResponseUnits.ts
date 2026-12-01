import { exists, mapValues } from '../../runtime.ts';
/**
 * A multi-unit opening: the units asked for and, once it opened, the units that filled (the rest were cancelled).
 */
export interface CreateVaultMarketLongResponseUnits {
  requested: number;
  filled?: number | null;
}

export function CreateVaultMarketLongResponseUnitsFromJSON(json: any): CreateVaultMarketLongResponseUnits {
  return CreateVaultMarketLongResponseUnitsFromJSONTyped(json, false);
}

export function CreateVaultMarketLongResponseUnitsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketLongResponseUnits {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'requested': json['requested'],
    'filled': !exists(json, 'filled') ? undefined : json['filled'],
  };
}

export function CreateVaultMarketLongResponseUnitsToJSON(value?: CreateVaultMarketLongResponseUnits | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'requested': value.requested,
    'filled': value.filled,
  };
}

