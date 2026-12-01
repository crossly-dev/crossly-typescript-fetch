import { exists, mapValues } from '../../runtime.ts';
export interface BuyerHomeResponseDataPinCase {
  pin: string;
  colour: string;
  rarityPct: number;
}

export function BuyerHomeResponseDataPinCaseFromJSON(json: any): BuyerHomeResponseDataPinCase {
  return BuyerHomeResponseDataPinCaseFromJSONTyped(json, false);
}

export function BuyerHomeResponseDataPinCaseFromJSONTyped(json: any, ignoreDiscriminator: boolean): BuyerHomeResponseDataPinCase {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'pin': json['pin'],
    'colour': json['colour'],
    'rarityPct': json['rarityPct'],
  };
}

export function BuyerHomeResponseDataPinCaseToJSON(value?: BuyerHomeResponseDataPinCase | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'pin': value.pin,
    'colour': value.colour,
    'rarityPct': value.rarityPct,
  };
}

