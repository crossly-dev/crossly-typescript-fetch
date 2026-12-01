import { exists, mapValues } from '../../runtime.ts';
import {
  CreateListingBulkAutomationResponseDataRows,
  CreateListingBulkAutomationResponseDataRowsFromJSON,
  CreateListingBulkAutomationResponseDataRowsFromJSONTyped,
  CreateListingBulkAutomationResponseDataRowsToJSON,
} from './CreateListingBulkAutomationResponseDataRows.ts';
import {
  CreateListingBulkAutomationResponseDataRuns,
  CreateListingBulkAutomationResponseDataRunsFromJSON,
  CreateListingBulkAutomationResponseDataRunsFromJSONTyped,
  CreateListingBulkAutomationResponseDataRunsToJSON,
} from './CreateListingBulkAutomationResponseDataRuns.ts';
import {
  CreateListingBulkAutomationResponseDataSkippedWhy,
  CreateListingBulkAutomationResponseDataSkippedWhyFromJSON,
  CreateListingBulkAutomationResponseDataSkippedWhyFromJSONTyped,
  CreateListingBulkAutomationResponseDataSkippedWhyToJSON,
} from './CreateListingBulkAutomationResponseDataSkippedWhy.ts';

export interface CreateListingBulkAutomationResponseData {
  runs: Array<CreateListingBulkAutomationResponseDataRuns>;
  verb: CreateListingBulkAutomationResponseDataVerbEnum;
  eligible: number;
  skipped: number;
  /**
   * Each reason a whole listing was left out, with how many: the "M skipped: why" line.
   */
  skippedWhy: Array<CreateListingBulkAutomationResponseDataSkippedWhy>;
  rows: Array<CreateListingBulkAutomationResponseDataRows>;
}

export enum CreateListingBulkAutomationResponseDataVerbEnum {
  Share = 'share',
  Relist = 'relist',
  PriceDrop = 'price_drop',
  OfferLikers = 'offer_likers'
}

export function CreateListingBulkAutomationResponseDataFromJSON(json: any): CreateListingBulkAutomationResponseData {
  return CreateListingBulkAutomationResponseDataFromJSONTyped(json, false);
}

export function CreateListingBulkAutomationResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingBulkAutomationResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'runs': ((json['runs'] as Array<any>).map(CreateListingBulkAutomationResponseDataRunsFromJSON)),
    'verb': json['verb'],
    'eligible': json['eligible'],
    'skipped': json['skipped'],
    'skippedWhy': ((json['skippedWhy'] as Array<any>).map(CreateListingBulkAutomationResponseDataSkippedWhyFromJSON)),
    'rows': ((json['rows'] as Array<any>).map(CreateListingBulkAutomationResponseDataRowsFromJSON)),
  };
}

export function CreateListingBulkAutomationResponseDataToJSON(value?: CreateListingBulkAutomationResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'runs': ((value.runs as Array<any>).map(CreateListingBulkAutomationResponseDataRunsToJSON)),
    'verb': value.verb,
    'eligible': value.eligible,
    'skipped': value.skipped,
    'skippedWhy': ((value.skippedWhy as Array<any>).map(CreateListingBulkAutomationResponseDataSkippedWhyToJSON)),
    'rows': ((value.rows as Array<any>).map(CreateListingBulkAutomationResponseDataRowsToJSON)),
  };
}

