import { exists, mapValues } from '../../runtime.ts';
import {
  CreateInboxSendOfferResponseMessage,
  CreateInboxSendOfferResponseMessageFromJSON,
  CreateInboxSendOfferResponseMessageFromJSONTyped,
  CreateInboxSendOfferResponseMessageToJSON,
} from './CreateInboxSendOfferResponseMessage.ts';

export interface CreateInboxSendOfferResponse {
  jobId: string;
  messageId: string;
  deliveryStatus?: CreateInboxSendOfferResponseDeliveryStatusEnum;
  message: CreateInboxSendOfferResponseMessage;
}

export enum CreateInboxSendOfferResponseDeliveryStatusEnum {
  Sending = 'sending',
  Sent = 'sent',
  Failed = 'failed'
}

export function CreateInboxSendOfferResponseFromJSON(json: any): CreateInboxSendOfferResponse {
  return CreateInboxSendOfferResponseFromJSONTyped(json, false);
}

export function CreateInboxSendOfferResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateInboxSendOfferResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'jobId': json['jobId'],
    'messageId': json['messageId'],
    'deliveryStatus': !exists(json, 'deliveryStatus') ? undefined : json['deliveryStatus'],
    'message': CreateInboxSendOfferResponseMessageFromJSON(json['message']),
  };
}

export function CreateInboxSendOfferResponseToJSON(value?: CreateInboxSendOfferResponse | null): any {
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
    'message': CreateInboxSendOfferResponseMessageToJSON(value.message),
  };
}

