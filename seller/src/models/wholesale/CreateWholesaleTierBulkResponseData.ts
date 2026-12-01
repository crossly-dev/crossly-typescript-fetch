import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWholesaleTierBulkResponseDataSkipped,
  CreateWholesaleTierBulkResponseDataSkippedFromJSON,
  CreateWholesaleTierBulkResponseDataSkippedFromJSONTyped,
  CreateWholesaleTierBulkResponseDataSkippedToJSON,
} from './CreateWholesaleTierBulkResponseDataSkipped.ts';

export interface CreateWholesaleTierBulkResponseData {
  updated: number;
  skipped: Array<CreateWholesaleTierBulkResponseDataSkipped>;
}

export function CreateWholesaleTierBulkResponseDataFromJSON(json: any): CreateWholesaleTierBulkResponseData {
  return CreateWholesaleTierBulkResponseDataFromJSONTyped(json, false);
}

export function CreateWholesaleTierBulkResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWholesaleTierBulkResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'updated': json['updated'],
    'skipped': ((json['skipped'] as Array<any>).map(CreateWholesaleTierBulkResponseDataSkippedFromJSON)),
  };
}

export function CreateWholesaleTierBulkResponseDataToJSON(value?: CreateWholesaleTierBulkResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'updated': value.updated,
    'skipped': ((value.skipped as Array<any>).map(CreateWholesaleTierBulkResponseDataSkippedToJSON)),
  };
}

