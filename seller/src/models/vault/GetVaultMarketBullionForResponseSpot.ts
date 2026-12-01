import { exists, mapValues } from '../../runtime.ts';
/**
 * The metal reference for this book's own content (null when the product is not keyed bullion).
 */
export interface GetVaultMarketBullionForResponseSpot {
  label: string;
  metal: GetVaultMarketBullionForResponseSpotMetalEnum;
  /**
   * Cents per troy ounce of pure metal.
   */
  priceCents?: number | null;
  source?: string | null;
  fetchedAt?: string | null;
  /**
   * fresh | stale | none: pegged quotes rest only on fresh spot.
   */
  state: GetVaultMarketBullionForResponseSpotStateEnum;
  staleAfterSeconds: number;
}

export enum GetVaultMarketBullionForResponseSpotMetalEnum {
  Gold = 'gold',
  Silver = 'silver',
  Platinum = 'platinum',
  Palladium = 'palladium'
}/**
*/
export enum GetVaultMarketBullionForResponseSpotStateEnum {
  None = 'none',
  Stale = 'stale',
  Fresh = 'fresh'
}

export function GetVaultMarketBullionForResponseSpotFromJSON(json: any): GetVaultMarketBullionForResponseSpot {
  return GetVaultMarketBullionForResponseSpotFromJSONTyped(json, false);
}

export function GetVaultMarketBullionForResponseSpotFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketBullionForResponseSpot {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'label': json['label'],
    'metal': json['metal'],
    'priceCents': !exists(json, 'priceCents') ? undefined : json['priceCents'],
    'source': !exists(json, 'source') ? undefined : json['source'],
    'fetchedAt': !exists(json, 'fetchedAt') ? undefined : json['fetchedAt'],
    'state': json['state'],
    'staleAfterSeconds': json['staleAfterSeconds'],
  };
}

export function GetVaultMarketBullionForResponseSpotToJSON(value?: GetVaultMarketBullionForResponseSpot | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'label': value.label,
    'metal': value.metal,
    'priceCents': value.priceCents,
    'source': value.source,
    'fetchedAt': value.fetchedAt,
    'state': value.state,
    'staleAfterSeconds': value.staleAfterSeconds,
  };
}

