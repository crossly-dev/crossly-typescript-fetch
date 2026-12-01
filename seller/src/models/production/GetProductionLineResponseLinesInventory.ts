import { exists, mapValues } from '../../runtime.ts';
export interface GetProductionLineResponseLinesInventory {
  total: number;
  sold: number;
  available: number;
  designerPair: number;
}

export function GetProductionLineResponseLinesInventoryFromJSON(json: any): GetProductionLineResponseLinesInventory {
  return GetProductionLineResponseLinesInventoryFromJSONTyped(json, false);
}

export function GetProductionLineResponseLinesInventoryFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetProductionLineResponseLinesInventory {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'total': json['total'],
    'sold': json['sold'],
    'available': json['available'],
    'designerPair': json['designerPair'],
  };
}

export function GetProductionLineResponseLinesInventoryToJSON(value?: GetProductionLineResponseLinesInventory | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'total': value.total,
    'sold': value.sold,
    'available': value.available,
    'designerPair': value.designerPair,
  };
}

