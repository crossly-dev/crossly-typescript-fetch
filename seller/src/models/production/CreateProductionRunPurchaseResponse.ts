import { exists, mapValues } from '../../runtime.ts';
export interface CreateProductionRunPurchaseResponse {
  unitId: string;
  editionNumber: number;
  priceCents: number;
  soldToHolder: boolean;
}

export function CreateProductionRunPurchaseResponseFromJSON(json: any): CreateProductionRunPurchaseResponse {
  return CreateProductionRunPurchaseResponseFromJSONTyped(json, false);
}

export function CreateProductionRunPurchaseResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateProductionRunPurchaseResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'unitId': json['unitId'],
    'editionNumber': json['editionNumber'],
    'priceCents': json['priceCents'],
    'soldToHolder': json['soldToHolder'],
  };
}

export function CreateProductionRunPurchaseResponseToJSON(value?: CreateProductionRunPurchaseResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'unitId': value.unitId,
    'editionNumber': value.editionNumber,
    'priceCents': value.priceCents,
    'soldToHolder': value.soldToHolder,
  };
}

