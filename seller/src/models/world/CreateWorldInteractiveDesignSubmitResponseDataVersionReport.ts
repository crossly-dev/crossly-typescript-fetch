import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorldInteractiveDesignSubmitResponseDataVersionReportStats,
  CreateWorldInteractiveDesignSubmitResponseDataVersionReportStatsFromJSON,
  CreateWorldInteractiveDesignSubmitResponseDataVersionReportStatsFromJSONTyped,
  CreateWorldInteractiveDesignSubmitResponseDataVersionReportStatsToJSON,
} from './CreateWorldInteractiveDesignSubmitResponseDataVersionReportStats.ts';

export interface CreateWorldInteractiveDesignSubmitResponseDataVersionReport {
  errors?: Array<{ [key: string]: any; }> | null;
  warnings?: Array<{ [key: string]: any; }> | null;
  stats?: CreateWorldInteractiveDesignSubmitResponseDataVersionReportStats | null;
  /**
   * The dry run's result: 'dryrun_ok', or the reason the document was killed.
   */
  dryRun?: string | null;
}

export function CreateWorldInteractiveDesignSubmitResponseDataVersionReportFromJSON(json: any): CreateWorldInteractiveDesignSubmitResponseDataVersionReport {
  return CreateWorldInteractiveDesignSubmitResponseDataVersionReportFromJSONTyped(json, false);
}

export function CreateWorldInteractiveDesignSubmitResponseDataVersionReportFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldInteractiveDesignSubmitResponseDataVersionReport {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'errors': !exists(json, 'errors') ? undefined : json['errors'],
    'warnings': !exists(json, 'warnings') ? undefined : json['warnings'],
    'stats': !exists(json, 'stats') ? undefined : CreateWorldInteractiveDesignSubmitResponseDataVersionReportStatsFromJSON(json['stats']),
    'dryRun': !exists(json, 'dryRun') ? undefined : json['dryRun'],
  };
}

export function CreateWorldInteractiveDesignSubmitResponseDataVersionReportToJSON(value?: CreateWorldInteractiveDesignSubmitResponseDataVersionReport | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'errors': value.errors,
    'warnings': value.warnings,
    'stats': CreateWorldInteractiveDesignSubmitResponseDataVersionReportStatsToJSON(value.stats),
    'dryRun': value.dryRun,
  };
}

