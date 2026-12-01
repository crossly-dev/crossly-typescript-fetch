import { exists, mapValues } from '../../runtime.ts';
export interface ListBrandingDropsItemConfigFormatDutch {
  startCents: number;
  floorCents: number;
  stepCents: number;
  stepMinutes: number;
}

export function ListBrandingDropsItemConfigFormatDutchFromJSON(json: any): ListBrandingDropsItemConfigFormatDutch {
  return ListBrandingDropsItemConfigFormatDutchFromJSONTyped(json, false);
}

export function ListBrandingDropsItemConfigFormatDutchFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBrandingDropsItemConfigFormatDutch {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'startCents': json['startCents'],
    'floorCents': json['floorCents'],
    'stepCents': json['stepCents'],
    'stepMinutes': json['stepMinutes'],
  };
}

export function ListBrandingDropsItemConfigFormatDutchToJSON(value?: ListBrandingDropsItemConfigFormatDutch | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'startCents': value.startCents,
    'floorCents': value.floorCents,
    'stepCents': value.stepCents,
    'stepMinutes': value.stepMinutes,
  };
}

