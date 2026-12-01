import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketWorldFloorBoardResponseHeat {
  underlying: string;
  code: string;
  name: string;
  /**
   * The underlying's last published reference (cents), the buckets' centre. Null: none yet.
   */
  spotCents?: number | null;
  ivAtm?: number | null;
  ivLabel: string;
  cells: Array<{ [key: string]: any; }>;
  /**
   * 0..1, each cell's share of this row's busiest cell (open interest + volume): the heat.
   */
  heat: Array<number>;
  href: string;
}

export function GetVaultMarketWorldFloorBoardResponseHeatFromJSON(json: any): GetVaultMarketWorldFloorBoardResponseHeat {
  return GetVaultMarketWorldFloorBoardResponseHeatFromJSONTyped(json, false);
}

export function GetVaultMarketWorldFloorBoardResponseHeatFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketWorldFloorBoardResponseHeat {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'underlying': json['underlying'],
    'code': json['code'],
    'name': json['name'],
    'spotCents': !exists(json, 'spotCents') ? undefined : json['spotCents'],
    'ivAtm': !exists(json, 'ivAtm') ? undefined : json['ivAtm'],
    'ivLabel': json['ivLabel'],
    'cells': json['cells'],
    'heat': json['heat'],
    'href': json['href'],
  };
}

export function GetVaultMarketWorldFloorBoardResponseHeatToJSON(value?: GetVaultMarketWorldFloorBoardResponseHeat | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'underlying': value.underlying,
    'code': value.code,
    'name': value.name,
    'spotCents': value.spotCents,
    'ivAtm': value.ivAtm,
    'ivLabel': value.ivLabel,
    'cells': value.cells,
    'heat': value.heat,
    'href': value.href,
  };
}

