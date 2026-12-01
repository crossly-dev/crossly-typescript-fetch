import { exists, mapValues } from '../../runtime.ts';
/**
 * best_sale, member_since, best_month.
 */
export interface ListProfileStatsItemDetail {
  title?: string | null;
  imageUrl?: string | null;
  platform?: string | null;
  date?: string | null;
}

export function ListProfileStatsItemDetailFromJSON(json: any): ListProfileStatsItemDetail {
  return ListProfileStatsItemDetailFromJSONTyped(json, false);
}

export function ListProfileStatsItemDetailFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListProfileStatsItemDetail {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'title': !exists(json, 'title') ? undefined : json['title'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
    'platform': !exists(json, 'platform') ? undefined : json['platform'],
    'date': !exists(json, 'date') ? undefined : json['date'],
  };
}

export function ListProfileStatsItemDetailToJSON(value?: ListProfileStatsItemDetail | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'title': value.title,
    'imageUrl': value.imageUrl,
    'platform': value.platform,
    'date': value.date,
  };
}

