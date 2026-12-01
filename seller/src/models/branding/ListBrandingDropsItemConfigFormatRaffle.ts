import { exists, mapValues } from '../../runtime.ts';
export interface ListBrandingDropsItemConfigFormatRaffle {
  entryOpensAt: string;
  entryClosesAt: string;
  drawAt: string;
  winners: number;
  holdMinutes: number;
}

export function ListBrandingDropsItemConfigFormatRaffleFromJSON(json: any): ListBrandingDropsItemConfigFormatRaffle {
  return ListBrandingDropsItemConfigFormatRaffleFromJSONTyped(json, false);
}

export function ListBrandingDropsItemConfigFormatRaffleFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBrandingDropsItemConfigFormatRaffle {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'entryOpensAt': json['entryOpensAt'],
    'entryClosesAt': json['entryClosesAt'],
    'drawAt': json['drawAt'],
    'winners': json['winners'],
    'holdMinutes': json['holdMinutes'],
  };
}

export function ListBrandingDropsItemConfigFormatRaffleToJSON(value?: ListBrandingDropsItemConfigFormatRaffle | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'entryOpensAt': value.entryOpensAt,
    'entryClosesAt': value.entryClosesAt,
    'drawAt': value.drawAt,
    'winners': value.winners,
    'holdMinutes': value.holdMinutes,
  };
}

