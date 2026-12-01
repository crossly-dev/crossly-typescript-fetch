import { exists, mapValues } from '../../runtime.ts';
export interface GetHomeResponsePinCase {
  pin: string;
  colour: string;
  rarityPct: number;
}

export function GetHomeResponsePinCaseFromJSON(json: any): GetHomeResponsePinCase {
  return GetHomeResponsePinCaseFromJSONTyped(json, false);
}

export function GetHomeResponsePinCaseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetHomeResponsePinCase {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'pin': json['pin'],
    'colour': json['colour'],
    'rarityPct': json['rarityPct'],
  };
}

export function GetHomeResponsePinCaseToJSON(value?: GetHomeResponsePinCase | null): any {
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

