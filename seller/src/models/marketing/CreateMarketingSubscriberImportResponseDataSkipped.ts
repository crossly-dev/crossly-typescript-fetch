import { exists, mapValues } from '../../runtime.ts';
export interface CreateMarketingSubscriberImportResponseDataSkipped {
  row: number;
  email: string;
  reason: CreateMarketingSubscriberImportResponseDataSkippedReasonEnum;
}

export enum CreateMarketingSubscriberImportResponseDataSkippedReasonEnum {
  Duplicate = 'duplicate',
  Unsubscribed = 'unsubscribed',
  InvalidEmail = 'invalid_email'
}

export function CreateMarketingSubscriberImportResponseDataSkippedFromJSON(json: any): CreateMarketingSubscriberImportResponseDataSkipped {
  return CreateMarketingSubscriberImportResponseDataSkippedFromJSONTyped(json, false);
}

export function CreateMarketingSubscriberImportResponseDataSkippedFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateMarketingSubscriberImportResponseDataSkipped {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'row': json['row'],
    'email': json['email'],
    'reason': json['reason'],
  };
}

export function CreateMarketingSubscriberImportResponseDataSkippedToJSON(value?: CreateMarketingSubscriberImportResponseDataSkipped | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'row': value.row,
    'email': value.email,
    'reason': value.reason,
  };
}

