import { exists, mapValues } from '../../runtime.ts';
import {
  CreateMarketingSubscriberImportResponseDataSkipped,
  CreateMarketingSubscriberImportResponseDataSkippedFromJSON,
  CreateMarketingSubscriberImportResponseDataSkippedFromJSONTyped,
  CreateMarketingSubscriberImportResponseDataSkippedToJSON,
} from './CreateMarketingSubscriberImportResponseDataSkipped.ts';

export interface CreateMarketingSubscriberImportResponseData {
  added: number;
  updated: number;
  /**
   * Rows left out: not an email, a duplicate in the file, or a person who unsubscribed themselves.
   */
  skipped: Array<CreateMarketingSubscriberImportResponseDataSkipped>;
}

export function CreateMarketingSubscriberImportResponseDataFromJSON(json: any): CreateMarketingSubscriberImportResponseData {
  return CreateMarketingSubscriberImportResponseDataFromJSONTyped(json, false);
}

export function CreateMarketingSubscriberImportResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateMarketingSubscriberImportResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'added': json['added'],
    'updated': json['updated'],
    'skipped': ((json['skipped'] as Array<any>).map(CreateMarketingSubscriberImportResponseDataSkippedFromJSON)),
  };
}

export function CreateMarketingSubscriberImportResponseDataToJSON(value?: CreateMarketingSubscriberImportResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'added': value.added,
    'updated': value.updated,
    'skipped': ((value.skipped as Array<any>).map(CreateMarketingSubscriberImportResponseDataSkippedToJSON)),
  };
}

