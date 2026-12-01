import { exists, mapValues } from '../../runtime.ts';
export interface ListVaultMarketShareWorldItem {
  seriesId: string;
  code: string;
  title?: string | null;
  imageUrl?: string | null;
  shares: number;
  totalShares: number;
  bps: number;
  caption: string;
  href: string;
  arPath?: string | null;
}

export function ListVaultMarketShareWorldItemFromJSON(json: any): ListVaultMarketShareWorldItem {
  return ListVaultMarketShareWorldItemFromJSONTyped(json, false);
}

export function ListVaultMarketShareWorldItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketShareWorldItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'seriesId': json['seriesId'],
    'code': json['code'],
    'title': !exists(json, 'title') ? undefined : json['title'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
    'shares': json['shares'],
    'totalShares': json['totalShares'],
    'bps': json['bps'],
    'caption': json['caption'],
    'href': json['href'],
    'arPath': !exists(json, 'arPath') ? undefined : json['arPath'],
  };
}

export function ListVaultMarketShareWorldItemToJSON(value?: ListVaultMarketShareWorldItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'seriesId': value.seriesId,
    'code': value.code,
    'title': value.title,
    'imageUrl': value.imageUrl,
    'shares': value.shares,
    'totalShares': value.totalShares,
    'bps': value.bps,
    'caption': value.caption,
    'href': value.href,
    'arPath': value.arPath,
  };
}

