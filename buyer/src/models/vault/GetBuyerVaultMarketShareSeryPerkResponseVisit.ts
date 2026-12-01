import { exists, mapValues } from '../../runtime.ts';
export interface GetBuyerVaultMarketShareSeryPerkResponseVisit {
  arPath: string;
  worldPath: string;
  text: string;
}

export function GetBuyerVaultMarketShareSeryPerkResponseVisitFromJSON(json: any): GetBuyerVaultMarketShareSeryPerkResponseVisit {
  return GetBuyerVaultMarketShareSeryPerkResponseVisitFromJSONTyped(json, false);
}

export function GetBuyerVaultMarketShareSeryPerkResponseVisitFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerVaultMarketShareSeryPerkResponseVisit {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'arPath': json['arPath'],
    'worldPath': json['worldPath'],
    'text': json['text'],
  };
}

export function GetBuyerVaultMarketShareSeryPerkResponseVisitToJSON(value?: GetBuyerVaultMarketShareSeryPerkResponseVisit | null): any {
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

