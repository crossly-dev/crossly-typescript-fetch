import { exists, mapValues } from '../../runtime.ts';
import {
  BuyerHomeResponseDataVaultWallUnits,
  BuyerHomeResponseDataVaultWallUnitsFromJSON,
  BuyerHomeResponseDataVaultWallUnitsFromJSONTyped,
  BuyerHomeResponseDataVaultWallUnitsToJSON,
} from './BuyerHomeResponseDataVaultWallUnits.ts';

/**
 * The owner's vault units on their trophy wall, when one stands here (vault-wall.ts); marks only as allowed.
 */
export interface BuyerHomeResponseDataVaultWall {
  /**
   * Visitors see marks (the owner's switch). The owner reads it to show the switch's state.
   */
  showValues: boolean;
  /**
   * This viewer sees marks: the owner, or anyone when showValues is on.
   */
  valuesShown: boolean;
  units: Array<BuyerHomeResponseDataVaultWallUnits>;
  /**
   * Pieces beyond the ones listed.
   */
  more: number;
}

export function BuyerHomeResponseDataVaultWallFromJSON(json: any): BuyerHomeResponseDataVaultWall {
  return BuyerHomeResponseDataVaultWallFromJSONTyped(json, false);
}

export function BuyerHomeResponseDataVaultWallFromJSONTyped(json: any, ignoreDiscriminator: boolean): BuyerHomeResponseDataVaultWall {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'showValues': json['showValues'],
    'valuesShown': json['valuesShown'],
    'units': ((json['units'] as Array<any>).map(BuyerHomeResponseDataVaultWallUnitsFromJSON)),
    'more': json['more'],
  };
}

export function BuyerHomeResponseDataVaultWallToJSON(value?: BuyerHomeResponseDataVaultWall | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'showValues': value.showValues,
    'valuesShown': value.valuesShown,
    'units': ((value.units as Array<any>).map(BuyerHomeResponseDataVaultWallUnitsToJSON)),
    'more': value.more,
  };
}

