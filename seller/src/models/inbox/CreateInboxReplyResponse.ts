import { exists, mapValues } from '../../runtime.ts';
export interface CreateInboxReplyResponse {
  jobId: string;
  messageId: string;
  deliveryStatus?: CreateInboxReplyResponseDeliveryStatusEnum;
}

export enum CreateInboxReplyResponseDeliveryStatusEnum {
  Sending = 'sending',
  Sent = 'sent',
  Failed = 'failed'
}

export function CreateInboxReplyResponseFromJSON(json: any): CreateInboxReplyResponse {
  return CreateInboxReplyResponseFromJSONTyped(json, false);
}

export function CreateInboxReplyResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateInboxReplyResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'jobId': json['jobId'],
    'messageId': json['messageId'],
    'deliveryStatus': !exists(json, 'deliveryStatus') ? undefined : json['deliveryStatus'],
  };
}

export function CreateInboxReplyResponseToJSON(value?: CreateInboxReplyResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'jobId': value.jobId,
    'messageId': value.messageId,
    'deliveryStatus': value.deliveryStatus,
  };
}

