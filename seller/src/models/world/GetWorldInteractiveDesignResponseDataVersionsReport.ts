import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldInteractiveDesignResponseDataVersionsReport {
  errors?: Array<{ [key: string]: any; }> | null;
  warnings?: Array<{ [key: string]: any; }> | null;
  stats?: { [key: string]: any; } | null;
  /**
   * The dry run's result: 'dryrun_ok', or the reason the document was killed.
   */
  dryRun?: string | null;
}

export function GetWorldInteractiveDesignResponseDataVersionsReportFromJSON(json: any): GetWorldInteractiveDesignResponseDataVersionsReport {
  return GetWorldInteractiveDesignResponseDataVersionsReportFromJSONTyped(json, false);
}

export function GetWorldInteractiveDesignResponseDataVersionsReportFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldInteractiveDesignResponseDataVersionsReport {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'errors': !exists(json, 'errors') ? undefined : json['errors'],
    'warnings': !exists(json, 'warnings') ? undefined : json['warnings'],
    'stats': !exists(json, 'stats') ? undefined : json['stats'],
    'dryRun': !exists(json, 'dryRun') ? undefined : json['dryRun'],
  };
}

export function GetWorldInteractiveDesignResponseDataVersionsReportToJSON(value?: GetWorldInteractiveDesignResponseDataVersionsReport | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'errors': value.errors,
    'warnings': value.warnings,
    'stats': value.stats,
    'dryRun': value.dryRun,
  };
}

