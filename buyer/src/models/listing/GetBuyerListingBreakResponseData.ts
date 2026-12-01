import { exists, mapValues } from '../../runtime.ts';
export interface GetBuyerListingBreakResponseData {
  id: string;
  title: string;
  format: string;
  status: string;
  slug?: string | null;
  priceCents: number;
  spotsLeft: number;
  seedCommit: string;
  seed?: string | null;
}

export function GetBuyerListingBreakResponseDataFromJSON(json: any): GetBuyerListingBreakResponseData {
  return GetBuyerListingBreakResponseDataFromJSONTyped(json, false);
}

export function GetBuyerListingBreakResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerListingBreakResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'title': json['title'],
    'format': json['format'],
    'status': json['status'],
    'slug': !exists(json, 'slug') ? undefined : json['slug'],
    'priceCents': json['priceCents'],
    'spotsLeft': json['spotsLeft'],
    'seedCommit': json['seedCommit'],
    'seed': !exists(json, 'seed') ? undefined : json['seed'],
  };
}

export function GetBuyerListingBreakResponseDataToJSON(value?: GetBuyerListingBreakResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'title': value.title,
    'format': value.format,
    'status': value.status,
    'slug': value.slug,
    'priceCents': value.priceCents,
    'spotsLeft': value.spotsLeft,
    'seedCommit': value.seedCommit,
    'seed': value.seed,
  };
}

