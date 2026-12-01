import { exists, mapValues } from '../../runtime.ts';
import {
  ListWholesaleRequestsItemAnswers,
  ListWholesaleRequestsItemAnswersFromJSON,
  ListWholesaleRequestsItemAnswersFromJSONTyped,
  ListWholesaleRequestsItemAnswersToJSON,
} from './ListWholesaleRequestsItemAnswers.ts';

export interface ListWholesaleRequestsItem {
  id: string;
  catalogId: string;
  catalogName: string;
  buyerUserId: string;
  buyerEmail: string;
  buyerName?: string | null;
  businessVerifiedAt?: Date | null;
  taxExemptStatus?: string | null;
  taxExemptCertificateUrl?: string | null;
  message?: string | null;
  answers?: Array<ListWholesaleRequestsItemAnswers> | null;
  resaleCertUrl?: string | null;
  resaleCertState?: string | null;
  taxId?: string | null;
  businessInfo?: { [key: string]: any; } | null;
  status: string;
  declineReason?: string | null;
  decidedAt?: Date | null;
  createdAt: Date;
}

export function ListWholesaleRequestsItemFromJSON(json: any): ListWholesaleRequestsItem {
  return ListWholesaleRequestsItemFromJSONTyped(json, false);
}

export function ListWholesaleRequestsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWholesaleRequestsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'catalogId': json['catalogId'],
    'catalogName': json['catalogName'],
    'buyerUserId': json['buyerUserId'],
    'buyerEmail': json['buyerEmail'],
    'buyerName': !exists(json, 'buyerName') ? undefined : json['buyerName'],
    'businessVerifiedAt': !exists(json, 'businessVerifiedAt') ? undefined : (json['businessVerifiedAt'] === null ? null : new Date(json['businessVerifiedAt'])),
    'taxExemptStatus': !exists(json, 'taxExemptStatus') ? undefined : json['taxExemptStatus'],
    'taxExemptCertificateUrl': !exists(json, 'taxExemptCertificateUrl') ? undefined : json['taxExemptCertificateUrl'],
    'message': !exists(json, 'message') ? undefined : json['message'],
    'answers': !exists(json, 'answers') ? undefined : (json['answers'] === null ? null : (json['answers'] as Array<any>).map(ListWholesaleRequestsItemAnswersFromJSON)),
    'resaleCertUrl': !exists(json, 'resaleCertUrl') ? undefined : json['resaleCertUrl'],
    'resaleCertState': !exists(json, 'resaleCertState') ? undefined : json['resaleCertState'],
    'taxId': !exists(json, 'taxId') ? undefined : json['taxId'],
    'businessInfo': !exists(json, 'businessInfo') ? undefined : json['businessInfo'],
    'status': json['status'],
    'declineReason': !exists(json, 'declineReason') ? undefined : json['declineReason'],
    'decidedAt': !exists(json, 'decidedAt') ? undefined : (json['decidedAt'] === null ? null : new Date(json['decidedAt'])),
    'createdAt': (new Date(json['createdAt'])),
  };
}

export function ListWholesaleRequestsItemToJSON(value?: ListWholesaleRequestsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'catalogId': value.catalogId,
    'catalogName': value.catalogName,
    'buyerUserId': value.buyerUserId,
    'buyerEmail': value.buyerEmail,
    'buyerName': value.buyerName,
    'businessVerifiedAt': value.businessVerifiedAt === undefined ? undefined : (value.businessVerifiedAt === null ? null : value.businessVerifiedAt.toISOString()),
    'taxExemptStatus': value.taxExemptStatus,
    'taxExemptCertificateUrl': value.taxExemptCertificateUrl,
    'message': value.message,
    'answers': value.answers === undefined ? undefined : (value.answers === null ? null : (value.answers as Array<any>).map(ListWholesaleRequestsItemAnswersToJSON)),
    'resaleCertUrl': value.resaleCertUrl,
    'resaleCertState': value.resaleCertState,
    'taxId': value.taxId,
    'businessInfo': value.businessInfo,
    'status': value.status,
    'declineReason': value.declineReason,
    'decidedAt': value.decidedAt === undefined ? undefined : (value.decidedAt === null ? null : value.decidedAt.toISOString()),
    'createdAt': (value.createdAt.toISOString()),
  };
}

