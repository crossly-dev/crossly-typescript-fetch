import { exists, mapValues } from '../../runtime.ts';
import {
  GetEmailEventPreviewResponseDataAttachments,
  GetEmailEventPreviewResponseDataAttachmentsFromJSON,
  GetEmailEventPreviewResponseDataAttachmentsFromJSONTyped,
  GetEmailEventPreviewResponseDataAttachmentsToJSON,
} from './GetEmailEventPreviewResponseDataAttachments.ts';
import {
  GetEmailEventPreviewResponseDataLinks,
  GetEmailEventPreviewResponseDataLinksFromJSON,
  GetEmailEventPreviewResponseDataLinksFromJSONTyped,
  GetEmailEventPreviewResponseDataLinksToJSON,
} from './GetEmailEventPreviewResponseDataLinks.ts';

export interface GetEmailEventPreviewResponseData {
  from: string;
  to?: string | null;
  subject: string;
  date?: string | null;
  text: string;
  truncated: boolean;
  links: Array<GetEmailEventPreviewResponseDataLinks>;
  attachments: Array<GetEmailEventPreviewResponseDataAttachments>;
  /**
   * How many address lines, email addresses and phone numbers were hidden.
   */
  redactions: number;
}

export function GetEmailEventPreviewResponseDataFromJSON(json: any): GetEmailEventPreviewResponseData {
  return GetEmailEventPreviewResponseDataFromJSONTyped(json, false);
}

export function GetEmailEventPreviewResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetEmailEventPreviewResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'from': json['from'],
    'to': !exists(json, 'to') ? undefined : json['to'],
    'subject': json['subject'],
    'date': !exists(json, 'date') ? undefined : json['date'],
    'text': json['text'],
    'truncated': json['truncated'],
    'links': ((json['links'] as Array<any>).map(GetEmailEventPreviewResponseDataLinksFromJSON)),
    'attachments': ((json['attachments'] as Array<any>).map(GetEmailEventPreviewResponseDataAttachmentsFromJSON)),
    'redactions': json['redactions'],
  };
}

export function GetEmailEventPreviewResponseDataToJSON(value?: GetEmailEventPreviewResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'from': value.from,
    'to': value.to,
    'subject': value.subject,
    'date': value.date,
    'text': value.text,
    'truncated': value.truncated,
    'links': ((value.links as Array<any>).map(GetEmailEventPreviewResponseDataLinksToJSON)),
    'attachments': ((value.attachments as Array<any>).map(GetEmailEventPreviewResponseDataAttachmentsToJSON)),
    'redactions': value.redactions,
  };
}

