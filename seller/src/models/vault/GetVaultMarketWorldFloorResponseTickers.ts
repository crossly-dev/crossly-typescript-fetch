import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketWorldFloorResponseTickers {
  bookKey: string;
  name: string;
  imageUrl?: string | null;
  /**
   * The last trade's price.
   */
  lastCents: number;
  priceText: string;
  /**
   * The move from the last trade before today, or null when there was none.
   */
  changeBps?: number | null;
  /**
   * "+3.2%", "-1.5%", "0.0%" or "--".
   */
  changeText: string;
  trades24h: number;
  /**
   * The book's display mark, when its quality is A, B or C.
   */
  markCents?: number | null;
  markQuality: GetVaultMarketWorldFloorResponseTickersMarkQualityEnum;
  href: string;
}

export enum GetVaultMarketWorldFloorResponseTickersMarkQualityEnum {
  None = 'none',
  C = 'C',
  A = 'A',
  B = 'B'
}

export function GetVaultMarketWorldFloorResponseTickersFromJSON(json: any): GetVaultMarketWorldFloorResponseTickers {
  return GetVaultMarketWorldFloorResponseTickersFromJSONTyped(json, false);
}

export function GetVaultMarketWorldFloorResponseTickersFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketWorldFloorResponseTickers {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'bookKey': json['bookKey'],
    'name': json['name'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
    'lastCents': json['lastCents'],
    'priceText': json['priceText'],
    'changeBps': !exists(json, 'changeBps') ? undefined : json['changeBps'],
    'changeText': json['changeText'],
    'trades24h': json['trades24h'],
    'markCents': !exists(json, 'markCents') ? undefined : json['markCents'],
    'markQuality': json['markQuality'],
    'href': json['href'],
  };
}

export function GetVaultMarketWorldFloorResponseTickersToJSON(value?: GetVaultMarketWorldFloorResponseTickers | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'bookKey': value.bookKey,
    'name': value.name,
    'imageUrl': value.imageUrl,
    'lastCents': value.lastCents,
    'priceText': value.priceText,
    'changeBps': value.changeBps,
    'changeText': value.changeText,
    'trades24h': value.trades24h,
    'markCents': value.markCents,
    'markQuality': value.markQuality,
    'href': value.href,
  };
}

