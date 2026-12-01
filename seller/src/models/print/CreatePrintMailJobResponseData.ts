import { exists, mapValues } from '../../runtime.ts';
import {
  CreatePrintMailJobResponseDataEstimate,
  CreatePrintMailJobResponseDataEstimateFromJSON,
  CreatePrintMailJobResponseDataEstimateFromJSONTyped,
  CreatePrintMailJobResponseDataEstimateToJSON,
} from './CreatePrintMailJobResponseDataEstimate.ts';
import {
  CreatePrintMailJobResponseDataSkipped,
  CreatePrintMailJobResponseDataSkippedFromJSON,
  CreatePrintMailJobResponseDataSkippedFromJSONTyped,
  CreatePrintMailJobResponseDataSkippedToJSON,
} from './CreatePrintMailJobResponseDataSkipped.ts';
import {
  ListPrintMailJobsItem,
  ListPrintMailJobsItemFromJSON,
  ListPrintMailJobsItemFromJSONTyped,
  ListPrintMailJobsItemToJSON,
} from './ListPrintMailJobsItem.ts';

export interface CreatePrintMailJobResponseData {
  job: ListPrintMailJobsItem;
  estimate: CreatePrintMailJobResponseDataEstimate;
  warnings: Array<string>;
  skipped: Array<CreatePrintMailJobResponseDataSkipped>;
}

export function CreatePrintMailJobResponseDataFromJSON(json: any): CreatePrintMailJobResponseData {
  return CreatePrintMailJobResponseDataFromJSONTyped(json, false);
}

export function CreatePrintMailJobResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreatePrintMailJobResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'job': ListPrintMailJobsItemFromJSON(json['job']),
    'estimate': CreatePrintMailJobResponseDataEstimateFromJSON(json['estimate']),
    'warnings': json['warnings'],
    'skipped': ((json['skipped'] as Array<any>).map(CreatePrintMailJobResponseDataSkippedFromJSON)),
  };
}

export function CreatePrintMailJobResponseDataToJSON(value?: CreatePrintMailJobResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'job': ListPrintMailJobsItemToJSON(value.job),
    'estimate': CreatePrintMailJobResponseDataEstimateToJSON(value.estimate),
    'warnings': value.warnings,
    'skipped': ((value.skipped as Array<any>).map(CreatePrintMailJobResponseDataSkippedToJSON)),
  };
}

