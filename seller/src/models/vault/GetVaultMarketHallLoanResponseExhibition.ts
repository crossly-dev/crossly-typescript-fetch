import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketHallLoanResponseExhibition {
  key: string;
  title: string;
  categorySlug: string;
  endsAt: string;
  next: string;
}

export function GetVaultMarketHallLoanResponseExhibitionFromJSON(json: any): GetVaultMarketHallLoanResponseExhibition {
  return GetVaultMarketHallLoanResponseExhibitionFromJSONTyped(json, false);
}

export function GetVaultMarketHallLoanResponseExhibitionFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketHallLoanResponseExhibition {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'key': json['key'],
    'title': json['title'],
    'categorySlug': json['categorySlug'],
    'endsAt': json['endsAt'],
    'next': json['next'],
  };
}

export function GetVaultMarketHallLoanResponseExhibitionToJSON(value?: GetVaultMarketHallLoanResponseExhibition | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'key': value.key,
    'title': value.title,
    'categorySlug': value.categorySlug,
    'endsAt': value.endsAt,
    'next': value.next,
  };
}

