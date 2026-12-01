import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketBullionForResponseSpot,
  GetVaultMarketBullionForResponseSpotFromJSON,
  GetVaultMarketBullionForResponseSpotFromJSONTyped,
  GetVaultMarketBullionForResponseSpotToJSON,
} from './GetVaultMarketBullionForResponseSpot.ts';

export interface ListVaultMarketBullionKeysItem {
  slug: string;
  label: string;
  metal: ListVaultMarketBullionKeysItemMetalEnum;
  form: string;
  size: string;
  sizeLabel: string;
  mint?: string | null;
  fineMg: number;
  members: number;
  /**
   * Units stored or listed in the vault across the family's books.
   */
  vaultUnits: number;
  /**
   * Best resting prices across the family's books (a pegged order on stale spot is left out).
   */
  bestBidCents?: number | null;
  bestAskCents?: number | null;
  /**
   * What one unit's metal is worth at spot: a reference, not a price.
   */
  meltReferenceCents?: number | null;
  spot?: GetVaultMarketBullionForResponseSpot | null;
}

export enum ListVaultMarketBullionKeysItemMetalEnum {
  Gold = 'gold',
  Silver = 'silver',
  Platinum = 'platinum',
  Palladium = 'palladium'
}

export function ListVaultMarketBullionKeysItemFromJSON(json: any): ListVaultMarketBullionKeysItem {
  return ListVaultMarketBullionKeysItemFromJSONTyped(json, false);
}

export function ListVaultMarketBullionKeysItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketBullionKeysItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'slug': json['slug'],
    'label': json['label'],
    'metal': json['metal'],
    'form': json['form'],
    'size': json['size'],
    'sizeLabel': json['sizeLabel'],
    'mint': !exists(json, 'mint') ? undefined : json['mint'],
    'fineMg': json['fineMg'],
    'members': json['members'],
    'vaultUnits': json['vaultUnits'],
    'bestBidCents': !exists(json, 'bestBidCents') ? undefined : json['bestBidCents'],
    'bestAskCents': !exists(json, 'bestAskCents') ? undefined : json['bestAskCents'],
    'meltReferenceCents': !exists(json, 'meltReferenceCents') ? undefined : json['meltReferenceCents'],
    'spot': !exists(json, 'spot') ? undefined : GetVaultMarketBullionForResponseSpotFromJSON(json['spot']),
  };
}

export function ListVaultMarketBullionKeysItemToJSON(value?: ListVaultMarketBullionKeysItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'slug': value.slug,
    'label': value.label,
    'metal': value.metal,
    'form': value.form,
    'size': value.size,
    'sizeLabel': value.sizeLabel,
    'mint': value.mint,
    'fineMg': value.fineMg,
    'members': value.members,
    'vaultUnits': value.vaultUnits,
    'bestBidCents': value.bestBidCents,
    'bestAskCents': value.bestAskCents,
    'meltReferenceCents': value.meltReferenceCents,
    'spot': GetVaultMarketBullionForResponseSpotToJSON(value.spot),
  };
}

