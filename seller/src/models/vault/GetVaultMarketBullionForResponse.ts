import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketBullionForResponseFamilies,
  GetVaultMarketBullionForResponseFamiliesFromJSON,
  GetVaultMarketBullionForResponseFamiliesFromJSONTyped,
  GetVaultMarketBullionForResponseFamiliesToJSON,
} from './GetVaultMarketBullionForResponseFamilies.ts';
import {
  GetVaultMarketBullionForResponseSpot,
  GetVaultMarketBullionForResponseSpotFromJSON,
  GetVaultMarketBullionForResponseSpotFromJSONTyped,
  GetVaultMarketBullionForResponseSpotToJSON,
} from './GetVaultMarketBullionForResponseSpot.ts';

export interface GetVaultMarketBullionForResponse {
  bookKey: string;
  families: Array<GetVaultMarketBullionForResponseFamilies>;
  spot?: GetVaultMarketBullionForResponseSpot | null;
  meltReferenceCents?: number | null;
}

export function GetVaultMarketBullionForResponseFromJSON(json: any): GetVaultMarketBullionForResponse {
  return GetVaultMarketBullionForResponseFromJSONTyped(json, false);
}

export function GetVaultMarketBullionForResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketBullionForResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'bookKey': json['bookKey'],
    'families': ((json['families'] as Array<any>).map(GetVaultMarketBullionForResponseFamiliesFromJSON)),
    'spot': !exists(json, 'spot') ? undefined : GetVaultMarketBullionForResponseSpotFromJSON(json['spot']),
    'meltReferenceCents': !exists(json, 'meltReferenceCents') ? undefined : json['meltReferenceCents'],
  };
}

export function GetVaultMarketBullionForResponseToJSON(value?: GetVaultMarketBullionForResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'bookKey': value.bookKey,
    'families': ((value.families as Array<any>).map(GetVaultMarketBullionForResponseFamiliesToJSON)),
    'spot': GetVaultMarketBullionForResponseSpotToJSON(value.spot),
    'meltReferenceCents': value.meltReferenceCents,
  };
}

