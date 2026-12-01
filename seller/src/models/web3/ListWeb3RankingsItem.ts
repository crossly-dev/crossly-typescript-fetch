import { exists, mapValues } from '../../runtime.ts';
export interface ListWeb3RankingsItem {
  rank: number;
  chain: string;
  contract: string;
  name?: string | null;
  slug?: string | null;
  imageUrl?: string | null;
  verified: boolean;
  volumeWei: string;
  sales: number;
  /**
   * Volume change against the window before, as a fraction (0.25 = +25%); null with no prior volume.
   */
  change?: number | null;
  floorWei?: string | null;
}

export function ListWeb3RankingsItemFromJSON(json: any): ListWeb3RankingsItem {
  return ListWeb3RankingsItemFromJSONTyped(json, false);
}

export function ListWeb3RankingsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWeb3RankingsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'rank': json['rank'],
    'chain': json['chain'],
    'contract': json['contract'],
    'name': !exists(json, 'name') ? undefined : json['name'],
    'slug': !exists(json, 'slug') ? undefined : json['slug'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
    'verified': json['verified'],
    'volumeWei': json['volumeWei'],
    'sales': json['sales'],
    'change': !exists(json, 'change') ? undefined : json['change'],
    'floorWei': !exists(json, 'floorWei') ? undefined : json['floorWei'],
  };
}

export function ListWeb3RankingsItemToJSON(value?: ListWeb3RankingsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'rank': value.rank,
    'chain': value.chain,
    'contract': value.contract,
    'name': value.name,
    'slug': value.slug,
    'imageUrl': value.imageUrl,
    'verified': value.verified,
    'volumeWei': value.volumeWei,
    'sales': value.sales,
    'change': value.change,
    'floorWei': value.floorWei,
  };
}

