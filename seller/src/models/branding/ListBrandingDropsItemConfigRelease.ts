import { exists, mapValues } from '../../runtime.ts';
/**
 * Drop everywhere: the other marketplaces it releases on (shared branding/drop-release.ts).
 */
export interface ListBrandingDropsItemConfigRelease {
  platforms: Array<string>;
  crosslyLeadMinutes: number;
  endRule: ListBrandingDropsItemConfigReleaseEndRuleEnum;
  /**
   * endRule = reprice: the marketplace price after the drop, in cents.
   */
  repriceCents?: number | null;
}

export enum ListBrandingDropsItemConfigReleaseEndRuleEnum {
  Delist = 'delist',
  Reprice = 'reprice',
  Keep = 'keep'
}

export function ListBrandingDropsItemConfigReleaseFromJSON(json: any): ListBrandingDropsItemConfigRelease {
  return ListBrandingDropsItemConfigReleaseFromJSONTyped(json, false);
}

export function ListBrandingDropsItemConfigReleaseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBrandingDropsItemConfigRelease {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'platforms': json['platforms'],
    'crosslyLeadMinutes': json['crosslyLeadMinutes'],
    'endRule': json['endRule'],
    'repriceCents': !exists(json, 'repriceCents') ? undefined : json['repriceCents'],
  };
}

export function ListBrandingDropsItemConfigReleaseToJSON(value?: ListBrandingDropsItemConfigRelease | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'platforms': value.platforms,
    'crosslyLeadMinutes': value.crosslyLeadMinutes,
    'endRule': value.endRule,
    'repriceCents': value.repriceCents,
  };
}

