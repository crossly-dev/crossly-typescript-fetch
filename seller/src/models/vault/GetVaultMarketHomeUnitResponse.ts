import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketHomeUnitResponseHome,
  GetVaultMarketHomeUnitResponseHomeFromJSON,
  GetVaultMarketHomeUnitResponseHomeFromJSONTyped,
  GetVaultMarketHomeUnitResponseHomeToJSON,
} from './GetVaultMarketHomeUnitResponseHome.ts';
import {
  GetVaultMarketHomeUnitResponseUnits,
  GetVaultMarketHomeUnitResponseUnitsFromJSON,
  GetVaultMarketHomeUnitResponseUnitsFromJSONTyped,
  GetVaultMarketHomeUnitResponseUnitsToJSON,
} from './GetVaultMarketHomeUnitResponseUnits.ts';

export interface GetVaultMarketHomeUnitResponse {
  home: GetVaultMarketHomeUnitResponseHome;
  /**
   * The most units one home shows.
   */
  max: number;
  shown: number;
  visitorsSee: number;
  /**
   * Plain words: who sees what, given the home's privacy.
   */
  note: string;
  units: Array<GetVaultMarketHomeUnitResponseUnits>;
}

export function GetVaultMarketHomeUnitResponseFromJSON(json: any): GetVaultMarketHomeUnitResponse {
  return GetVaultMarketHomeUnitResponseFromJSONTyped(json, false);
}

export function GetVaultMarketHomeUnitResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketHomeUnitResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'home': GetVaultMarketHomeUnitResponseHomeFromJSON(json['home']),
    'max': json['max'],
    'shown': json['shown'],
    'visitorsSee': json['visitorsSee'],
    'note': json['note'],
    'units': ((json['units'] as Array<any>).map(GetVaultMarketHomeUnitResponseUnitsFromJSON)),
  };
}

export function GetVaultMarketHomeUnitResponseToJSON(value?: GetVaultMarketHomeUnitResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'home': GetVaultMarketHomeUnitResponseHomeToJSON(value.home),
    'max': value.max,
    'shown': value.shown,
    'visitorsSee': value.visitorsSee,
    'note': value.note,
    'units': ((value.units as Array<any>).map(GetVaultMarketHomeUnitResponseUnitsToJSON)),
  };
}

