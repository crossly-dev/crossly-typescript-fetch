import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldGameByGameResponseDataCreator {
  /**
   * "Crossly" for a house experience, else the seller's name or
   */
  name: string;
  /**
   * Their shop on Crossly, when they have one.
   */
  href?: string | null;
  house: boolean;
}

export function GetWorldGameByGameResponseDataCreatorFromJSON(json: any): GetWorldGameByGameResponseDataCreator {
  return GetWorldGameByGameResponseDataCreatorFromJSONTyped(json, false);
}

export function GetWorldGameByGameResponseDataCreatorFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldGameByGameResponseDataCreator {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': json['name'],
    'href': !exists(json, 'href') ? undefined : json['href'],
    'house': json['house'],
  };
}

export function GetWorldGameByGameResponseDataCreatorToJSON(value?: GetWorldGameByGameResponseDataCreator | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'name': value.name,
    'href': value.href,
    'house': value.house,
  };
}

