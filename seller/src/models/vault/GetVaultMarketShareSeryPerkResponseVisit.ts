import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketShareSeryPerkResponseVisit {
  arPath: string;
  worldPath: string;
  text: string;
}

export function GetVaultMarketShareSeryPerkResponseVisitFromJSON(json: any): GetVaultMarketShareSeryPerkResponseVisit {
  return GetVaultMarketShareSeryPerkResponseVisitFromJSONTyped(json, false);
}

export function GetVaultMarketShareSeryPerkResponseVisitFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketShareSeryPerkResponseVisit {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'arPath': json['arPath'],
    'worldPath': json['worldPath'],
    'text': json['text'],
  };
}

export function GetVaultMarketShareSeryPerkResponseVisitToJSON(value?: GetVaultMarketShareSeryPerkResponseVisit | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'arPath': value.arPath,
    'worldPath': value.worldPath,
    'text': value.text,
  };
}

