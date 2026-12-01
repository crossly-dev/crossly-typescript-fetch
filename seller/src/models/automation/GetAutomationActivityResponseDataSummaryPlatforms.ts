import { exists, mapValues } from '../../runtime.ts';
export interface GetAutomationActivityResponseDataSummaryPlatforms {
  /**
   * null = the marketplace was not recorded (a step whose item data is no longer kept).
   */
  platform?: string | null;
  done: number;
  failed: number;
  skipped: number;
  /**
   * Done actions by kind.
   */
  counts: { [key: string]: any; };
  lastAt?: string | null;
  /**
   * The workflows that acted here in the range (for the row's next run).
   */
  workflowIds: Array<string>;
}

export function GetAutomationActivityResponseDataSummaryPlatformsFromJSON(json: any): GetAutomationActivityResponseDataSummaryPlatforms {
  return GetAutomationActivityResponseDataSummaryPlatformsFromJSONTyped(json, false);
}

export function GetAutomationActivityResponseDataSummaryPlatformsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAutomationActivityResponseDataSummaryPlatforms {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'platform': !exists(json, 'platform') ? undefined : json['platform'],
    'done': json['done'],
    'failed': json['failed'],
    'skipped': json['skipped'],
    'counts': json['counts'],
    'lastAt': !exists(json, 'lastAt') ? undefined : json['lastAt'],
    'workflowIds': json['workflowIds'],
  };
}

export function GetAutomationActivityResponseDataSummaryPlatformsToJSON(value?: GetAutomationActivityResponseDataSummaryPlatforms | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'platform': value.platform,
    'done': value.done,
    'failed': value.failed,
    'skipped': value.skipped,
    'counts': value.counts,
    'lastAt': value.lastAt,
    'workflowIds': value.workflowIds,
  };
}

