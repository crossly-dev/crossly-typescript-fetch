import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketBullionPegPreviewResponseSpot {
  label: string;
  metal: GetVaultMarketBullionPegPreviewResponseSpotMetalEnum;
  /**
   * Cents per troy ounce of pure metal.
   */
  priceCents?: number | null;
  source?: string | null;
  fetchedAt?: string | null;
  /**
   * fresh | stale | none: pegged quotes rest only on fresh spot.
   */
  state: GetVaultMarketBullionPegPreviewResponseSpotStateEnum;
  staleAfterSeconds: number;
}

export enum GetVaultMarketBullionPegPreviewResponseSpotMetalEnum {
  Gold = 'gold',
  Silver = 'silver',
  Platinum = 'platinum',
  Palladium = 'palladium'
}/**
*/
export enum GetVaultMarketBullionPegPreviewResponseSpotStateEnum {
  None = 'none',
  Stale = 'stale',
  Fresh = 'fresh'
}

export function GetVaultMarketBullionPegPreviewResponseSpotFromJSON(json: any): GetVaultMarketBullionPegPreviewResponseSpot {
  return GetVaultMarketBullionPegPreviewResponseSpotFromJSONTyped(json, false);
}

export function GetVaultMarketBullionPegPreviewResponseSpotFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketBullionPegPreviewResponseSpot {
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

export function GetVaultMarketBullionPegPreviewResponseSpotToJSON(value?: GetVaultMarketBullionPegPreviewResponseSpot | null): any {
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

