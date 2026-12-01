import { exists, mapValues } from '../../runtime.ts';
import {
  GetHomeResponseVaultWallUnits,
  GetHomeResponseVaultWallUnitsFromJSON,
  GetHomeResponseVaultWallUnitsFromJSONTyped,
  GetHomeResponseVaultWallUnitsToJSON,
} from './GetHomeResponseVaultWallUnits.ts';

/**
 * The owner's vault units on their trophy wall, when one stands here (vault-wall.ts); marks only as allowed.
 */
export interface GetHomeResponseVaultWall {
  /**
   * Visitors see marks (the owner's switch). The owner reads it to show the switch's state.
   */
  showValues: boolean;
  /**
   * This viewer sees marks: the owner, or anyone when showValues is on.
   */
  valuesShown: boolean;
  units: Array<GetHomeResponseVaultWallUnits>;
  /**
   * Pieces beyond the ones listed.
   */
  more: number;
}

export function GetHomeResponseVaultWallFromJSON(json: any): GetHomeResponseVaultWall {
  return GetHomeResponseVaultWallFromJSONTyped(json, false);
}

export function GetHomeResponseVaultWallFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetHomeResponseVaultWall {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'showValues': json['showValues'],
    'valuesShown': json['valuesShown'],
    'units': ((json['units'] as Array<any>).map(GetHomeResponseVaultWallUnitsFromJSON)),
    'more': json['more'],
  };
}

export function GetHomeResponseVaultWallToJSON(value?: GetHomeResponseVaultWall | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'showValues': value.showValues,
    'valuesShown': value.valuesShown,
    'units': ((value.units as Array<any>).map(GetHomeResponseVaultWallUnitsToJSON)),
    'more': value.more,
  };
}

