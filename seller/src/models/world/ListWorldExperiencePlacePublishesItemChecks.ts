import { exists, mapValues } from '../../runtime.ts';
import {
  ListWorldExperiencePlacePublishesItemChecksScan,
  ListWorldExperiencePlacePublishesItemChecksScanFromJSON,
  ListWorldExperiencePlacePublishesItemChecksScanFromJSONTyped,
  ListWorldExperiencePlacePublishesItemChecksScanToJSON,
} from './ListWorldExperiencePlacePublishesItemChecksScan.ts';

export interface ListWorldExperiencePlacePublishesItemChecks {
  blocking: number;
  warnings: number;
  problems: Array<{ [key: string]: any; }>;
  scriptsChanged: boolean;
  scan?: ListWorldExperiencePlacePublishesItemChecksScan | null;
}

export function ListWorldExperiencePlacePublishesItemChecksFromJSON(json: any): ListWorldExperiencePlacePublishesItemChecks {
  return ListWorldExperiencePlacePublishesItemChecksFromJSONTyped(json, false);
}

export function ListWorldExperiencePlacePublishesItemChecksFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldExperiencePlacePublishesItemChecks {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'blocking': json['blocking'],
    'warnings': json['warnings'],
    'problems': json['problems'],
    'scriptsChanged': json['scriptsChanged'],
    'scan': !exists(json, 'scan') ? undefined : ListWorldExperiencePlacePublishesItemChecksScanFromJSON(json['scan']),
  };
}

export function ListWorldExperiencePlacePublishesItemChecksToJSON(value?: ListWorldExperiencePlacePublishesItemChecks | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'blocking': value.blocking,
    'warnings': value.warnings,
    'problems': value.problems,
    'scriptsChanged': value.scriptsChanged,
    'scan': ListWorldExperiencePlacePublishesItemChecksScanToJSON(value.scan),
  };
}

