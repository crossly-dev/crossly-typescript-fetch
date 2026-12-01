import { exists, mapValues } from '../../runtime.ts';
export interface ListVaultMarketSetGoalSetsItem {
  goalId?: string | null;
  title: string;
  categoryName?: string | null;
  /**
   * Pieces in the set, when known (the directory count; the goal counts the catalogue itself).
   */
  pieces?: number | null;
  /**
   * Pieces of it you already hold in the vault, when known.
   */
  heldInVault?: number | null;
  href: string;
  category: string;
  brandSlug: string;
  modelSlug: string;
}

export function ListVaultMarketSetGoalSetsItemFromJSON(json: any): ListVaultMarketSetGoalSetsItem {
  return ListVaultMarketSetGoalSetsItemFromJSONTyped(json, false);
}

export function ListVaultMarketSetGoalSetsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketSetGoalSetsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'goalId': !exists(json, 'goalId') ? undefined : json['goalId'],
    'title': json['title'],
    'categoryName': !exists(json, 'categoryName') ? undefined : json['categoryName'],
    'pieces': !exists(json, 'pieces') ? undefined : json['pieces'],
    'heldInVault': !exists(json, 'heldInVault') ? undefined : json['heldInVault'],
    'href': json['href'],
    'category': json['category'],
    'brandSlug': json['brandSlug'],
    'modelSlug': json['modelSlug'],
  };
}

export function ListVaultMarketSetGoalSetsItemToJSON(value?: ListVaultMarketSetGoalSetsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'goalId': value.goalId,
    'title': value.title,
    'categoryName': value.categoryName,
    'pieces': value.pieces,
    'heldInVault': value.heldInVault,
    'href': value.href,
    'category': value.category,
    'brandSlug': value.brandSlug,
    'modelSlug': value.modelSlug,
  };
}

