import { exists, mapValues } from '../../runtime.ts';
export interface ListPrintMailJobsItem {
  id: string;
  sellerUserId: string;
  collectionId: string;
  designVersion: number;
  credentialId?: string | null;
  provider: string;
  mode: string;
  format: string;
  recipientCount: number;
  pdfUrl?: string | null;
  estimateCents?: number | null;
  estimateBasis?: string | null;
  status: string;
  confirmedAt?: Date | null;
  confirmedByUserId?: string | null;
  error?: string | null;
  createdAt: Date;
  updatedAt: Date;
}

export function ListPrintMailJobsItemFromJSON(json: any): ListPrintMailJobsItem {
  return ListPrintMailJobsItemFromJSONTyped(json, false);
}

export function ListPrintMailJobsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListPrintMailJobsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'sellerUserId': json['sellerUserId'],
    'collectionId': json['collectionId'],
    'designVersion': json['designVersion'],
    'credentialId': !exists(json, 'credentialId') ? undefined : json['credentialId'],
    'provider': json['provider'],
    'mode': json['mode'],
    'format': json['format'],
    'recipientCount': json['recipientCount'],
    'pdfUrl': !exists(json, 'pdfUrl') ? undefined : json['pdfUrl'],
    'estimateCents': !exists(json, 'estimateCents') ? undefined : json['estimateCents'],
    'estimateBasis': !exists(json, 'estimateBasis') ? undefined : json['estimateBasis'],
    'status': json['status'],
    'confirmedAt': !exists(json, 'confirmedAt') ? undefined : (json['confirmedAt'] === null ? null : new Date(json['confirmedAt'])),
    'confirmedByUserId': !exists(json, 'confirmedByUserId') ? undefined : json['confirmedByUserId'],
    'error': !exists(json, 'error') ? undefined : json['error'],
    'createdAt': (new Date(json['createdAt'])),
    'updatedAt': (new Date(json['updatedAt'])),
  };
}

export function ListPrintMailJobsItemToJSON(value?: ListPrintMailJobsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'sellerUserId': value.sellerUserId,
    'collectionId': value.collectionId,
    'designVersion': value.designVersion,
    'credentialId': value.credentialId,
    'provider': value.provider,
    'mode': value.mode,
    'format': value.format,
    'recipientCount': value.recipientCount,
    'pdfUrl': value.pdfUrl,
    'estimateCents': value.estimateCents,
    'estimateBasis': value.estimateBasis,
    'status': value.status,
    'confirmedAt': value.confirmedAt === undefined ? undefined : (value.confirmedAt === null ? null : value.confirmedAt.toISOString()),
    'confirmedByUserId': value.confirmedByUserId,
    'error': value.error,
    'createdAt': (value.createdAt.toISOString()),
    'updatedAt': (value.updatedAt.toISOString()),
  };
}

