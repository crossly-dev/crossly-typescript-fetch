import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldEconomyResponseDataTerms,
  GetWorldEconomyResponseDataTermsFromJSON,
  GetWorldEconomyResponseDataTermsFromJSONTyped,
  GetWorldEconomyResponseDataTermsToJSON,
} from './GetWorldEconomyResponseDataTerms.ts';

export interface GetWorldEconomyResponseDataScheduled {
  version: number;
  terms: GetWorldEconomyResponseDataTerms;
  summary: string;
  announcedAt: string;
  effectiveAt: string;
}

export function GetWorldEconomyResponseDataScheduledFromJSON(json: any): GetWorldEconomyResponseDataScheduled {
  return GetWorldEconomyResponseDataScheduledFromJSONTyped(json, false);
}

export function GetWorldEconomyResponseDataScheduledFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldEconomyResponseDataScheduled {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'version': json['version'],
    'terms': GetWorldEconomyResponseDataTermsFromJSON(json['terms']),
    'summary': json['summary'],
    'announcedAt': json['announcedAt'],
    'effectiveAt': json['effectiveAt'],
  };
}

export function GetWorldEconomyResponseDataScheduledToJSON(value?: GetWorldEconomyResponseDataScheduled | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'version': value.version,
    'terms': GetWorldEconomyResponseDataTermsToJSON(value.terms),
    'summary': value.summary,
    'announcedAt': value.announcedAt,
    'effectiveAt': value.effectiveAt,
  };
}

