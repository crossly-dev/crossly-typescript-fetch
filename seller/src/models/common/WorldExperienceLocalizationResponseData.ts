import { exists, mapValues } from '../../runtime.ts';
import {
  WorldExperienceLocalizationResponseDataCoverage,
  WorldExperienceLocalizationResponseDataCoverageFromJSON,
  WorldExperienceLocalizationResponseDataCoverageFromJSONTyped,
  WorldExperienceLocalizationResponseDataCoverageToJSON,
} from './WorldExperienceLocalizationResponseDataCoverage.ts';
import {
  WorldExperienceLocalizationResponseDataLocales,
  WorldExperienceLocalizationResponseDataLocalesFromJSON,
  WorldExperienceLocalizationResponseDataLocalesFromJSONTyped,
  WorldExperienceLocalizationResponseDataLocalesToJSON,
} from './WorldExperienceLocalizationResponseDataLocales.ts';
import {
  WorldExperienceLocalizationResponseDataSource,
  WorldExperienceLocalizationResponseDataSourceFromJSON,
  WorldExperienceLocalizationResponseDataSourceFromJSONTyped,
  WorldExperienceLocalizationResponseDataSourceToJSON,
} from './WorldExperienceLocalizationResponseDataSource.ts';

export interface WorldExperienceLocalizationResponseData {
  /**
   * Every language but English, with what it still misses.
   */
  coverage: Array<WorldExperienceLocalizationResponseDataCoverage>;
  sourceLocale: string;
  source: WorldExperienceLocalizationResponseDataSource;
  locales: WorldExperienceLocalizationResponseDataLocales;
  updatedAt?: string | null;
}

export function WorldExperienceLocalizationResponseDataFromJSON(json: any): WorldExperienceLocalizationResponseData {
  return WorldExperienceLocalizationResponseDataFromJSONTyped(json, false);
}

export function WorldExperienceLocalizationResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): WorldExperienceLocalizationResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'coverage': ((json['coverage'] as Array<any>).map(WorldExperienceLocalizationResponseDataCoverageFromJSON)),
    'sourceLocale': json['sourceLocale'],
    'source': WorldExperienceLocalizationResponseDataSourceFromJSON(json['source']),
    'locales': WorldExperienceLocalizationResponseDataLocalesFromJSON(json['locales']),
    'updatedAt': !exists(json, 'updatedAt') ? undefined : json['updatedAt'],
  };
}

export function WorldExperienceLocalizationResponseDataToJSON(value?: WorldExperienceLocalizationResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'coverage': ((value.coverage as Array<any>).map(WorldExperienceLocalizationResponseDataCoverageToJSON)),
    'sourceLocale': value.sourceLocale,
    'source': WorldExperienceLocalizationResponseDataSourceToJSON(value.source),
    'locales': WorldExperienceLocalizationResponseDataLocalesToJSON(value.locales),
    'updatedAt': value.updatedAt,
  };
}

