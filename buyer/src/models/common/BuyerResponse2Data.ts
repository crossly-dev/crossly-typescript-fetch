import { exists, mapValues } from '../../runtime.ts';
export interface BuyerResponse2Data {
  id: string;
}

export function BuyerResponse2DataFromJSON(json: any): BuyerResponse2Data {
  return BuyerResponse2DataFromJSONTyped(json, false);
}

export function BuyerResponse2DataFromJSONTyped(json: any, ignoreDiscriminator: boolean): BuyerResponse2Data {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
  };
}

export function BuyerResponse2DataToJSON(value?: BuyerResponse2Data | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
  };
}

