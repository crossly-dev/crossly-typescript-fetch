import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldExperienceSplitResponseDataCurrentShares,
  GetWorldExperienceSplitResponseDataCurrentSharesFromJSON,
  GetWorldExperienceSplitResponseDataCurrentSharesFromJSONTyped,
  GetWorldExperienceSplitResponseDataCurrentSharesToJSON,
} from './GetWorldExperienceSplitResponseDataCurrentShares.ts';

export interface GetWorldExperienceSplitResponseDataScheduled {
  version: number;
  shares: Array<GetWorldExperienceSplitResponseDataCurrentShares>;
  effectiveAt: string;
  announcedAt: string;
}

export function GetWorldExperienceSplitResponseDataScheduledFromJSON(json: any): GetWorldExperienceSplitResponseDataScheduled {
  return GetWorldExperienceSplitResponseDataScheduledFromJSONTyped(json, false);
}

export function GetWorldExperienceSplitResponseDataScheduledFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceSplitResponseDataScheduled {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'version': json['version'],
    'shares': ((json['shares'] as Array<any>).map(GetWorldExperienceSplitResponseDataCurrentSharesFromJSON)),
    'effectiveAt': json['effectiveAt'],
    'announcedAt': json['announcedAt'],
  };
}

export function GetWorldExperienceSplitResponseDataScheduledToJSON(value?: GetWorldExperienceSplitResponseDataScheduled | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'version': value.version,
    'shares': ((value.shares as Array<any>).map(GetWorldExperienceSplitResponseDataCurrentSharesToJSON)),
    'effectiveAt': value.effectiveAt,
    'announcedAt': value.announcedAt,
  };
}

