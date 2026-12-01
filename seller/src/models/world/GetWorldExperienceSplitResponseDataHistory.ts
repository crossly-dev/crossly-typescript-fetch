import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldExperienceSplitResponseDataHistory {
  version: number;
  shares: Array<{ [key: string]: any; }>;
  effectiveAt: string;
  announcedAt: string;
}

export function GetWorldExperienceSplitResponseDataHistoryFromJSON(json: any): GetWorldExperienceSplitResponseDataHistory {
  return GetWorldExperienceSplitResponseDataHistoryFromJSONTyped(json, false);
}

export function GetWorldExperienceSplitResponseDataHistoryFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceSplitResponseDataHistory {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'version': json['version'],
    'shares': json['shares'],
    'effectiveAt': json['effectiveAt'],
    'announcedAt': json['announcedAt'],
  };
}

export function GetWorldExperienceSplitResponseDataHistoryToJSON(value?: GetWorldExperienceSplitResponseDataHistory | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'version': value.version,
    'shares': value.shares,
    'effectiveAt': value.effectiveAt,
    'announcedAt': value.announcedAt,
  };
}

