import { exists, mapValues } from '../../runtime.ts';
export interface BuyerRentalResponseDataInspection {
  item: string;
  ok: boolean;
}

export function BuyerRentalResponseDataInspectionFromJSON(json: any): BuyerRentalResponseDataInspection {
  return BuyerRentalResponseDataInspectionFromJSONTyped(json, false);
}

export function BuyerRentalResponseDataInspectionFromJSONTyped(json: any, ignoreDiscriminator: boolean): BuyerRentalResponseDataInspection {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'item': json['item'],
    'ok': json['ok'],
  };
}

export function BuyerRentalResponseDataInspectionToJSON(value?: BuyerRentalResponseDataInspection | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'item': value.item,
    'ok': value.ok,
  };
}

