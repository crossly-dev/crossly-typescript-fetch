import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketWorldFloorBoardResponseOdds {
  id: string;
  ticker: string;
  title: string;
  expiryDay: string;
  probabilityBps?: number | null;
  label: string;
  practice: boolean;
  href: string;
}

export function GetVaultMarketWorldFloorBoardResponseOddsFromJSON(json: any): GetVaultMarketWorldFloorBoardResponseOdds {
  return GetVaultMarketWorldFloorBoardResponseOddsFromJSONTyped(json, false);
}

export function GetVaultMarketWorldFloorBoardResponseOddsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketWorldFloorBoardResponseOdds {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'ticker': json['ticker'],
    'title': json['title'],
    'expiryDay': json['expiryDay'],
    'probabilityBps': !exists(json, 'probabilityBps') ? undefined : json['probabilityBps'],
    'label': json['label'],
    'practice': json['practice'],
    'href': json['href'],
  };
}

export function GetVaultMarketWorldFloorBoardResponseOddsToJSON(value?: GetVaultMarketWorldFloorBoardResponseOdds | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'ticker': value.ticker,
    'title': value.title,
    'expiryDay': value.expiryDay,
    'probabilityBps': value.probabilityBps,
    'label': value.label,
    'practice': value.practice,
    'href': value.href,
  };
}

