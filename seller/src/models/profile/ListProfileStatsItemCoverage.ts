import { exists, mapValues } from '../../runtime.ts';
/**
 * Owner: exact row count. Public: rows is a bucket (0, 1 or 10 meaning '0' | '1+' | '10+'), verifiedShare 0.
 */
export interface ListProfileStatsItemCoverage {
  rows: number;
  verifiedShare: number;
}

export function ListProfileStatsItemCoverageFromJSON(json: any): ListProfileStatsItemCoverage {
  return ListProfileStatsItemCoverageFromJSONTyped(json, false);
}

export function ListProfileStatsItemCoverageFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListProfileStatsItemCoverage {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'rows': json['rows'],
    'verifiedShare': json['verifiedShare'],
  };
}

export function ListProfileStatsItemCoverageToJSON(value?: ListProfileStatsItemCoverage | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'rows': value.rows,
    'verifiedShare': value.verifiedShare,
  };
}

