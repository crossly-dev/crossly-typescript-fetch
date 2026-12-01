import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketSharePaperSeryBookResponseHouse {
  bidCents: number;
  askCents: number;
}

export function GetVaultMarketSharePaperSeryBookResponseHouseFromJSON(json: any): GetVaultMarketSharePaperSeryBookResponseHouse {
  return GetVaultMarketSharePaperSeryBookResponseHouseFromJSONTyped(json, false);
}

export function GetVaultMarketSharePaperSeryBookResponseHouseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketSharePaperSeryBookResponseHouse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'bidCents': json['bidCents'],
    'askCents': json['askCents'],
  };
}

export function GetVaultMarketSharePaperSeryBookResponseHouseToJSON(value?: GetVaultMarketSharePaperSeryBookResponseHouse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'bidCents': value.bidCents,
    'askCents': value.askCents,
  };
}

