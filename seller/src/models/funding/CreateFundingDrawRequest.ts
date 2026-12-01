import { exists, mapValues } from '../../runtime.ts';
export interface CreateFundingDrawRequest {
  amountCents: number;
  supplierName: string;
  acceptedAprBps: number;
  idempotencyKey: string;
  invoiceRef?: string;
  invoiceUrl?: string;
  /**
   * An uploaded invoice: POST …/funding/invoice-files, PUT the bytes, then draw with its id.
   */
  invoiceFileId?: string;
}

export function CreateFundingDrawRequestFromJSON(json: any): CreateFundingDrawRequest {
  return CreateFundingDrawRequestFromJSONTyped(json, false);
}

export function CreateFundingDrawRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateFundingDrawRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'amountCents': json['amountCents'],
    'supplierName': json['supplierName'],
    'acceptedAprBps': json['acceptedAprBps'],
    'idempotencyKey': json['idempotencyKey'],
    'invoiceRef': !exists(json, 'invoiceRef') ? undefined : json['invoiceRef'],
    'invoiceUrl': !exists(json, 'invoiceUrl') ? undefined : json['invoiceUrl'],
    'invoiceFileId': !exists(json, 'invoiceFileId') ? undefined : json['invoiceFileId'],
  };
}

export function CreateFundingDrawRequestToJSON(value?: CreateFundingDrawRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'amountCents': value.amountCents,
    'supplierName': value.supplierName,
    'acceptedAprBps': value.acceptedAprBps,
    'idempotencyKey': value.idempotencyKey,
    'invoiceRef': value.invoiceRef,
    'invoiceUrl': value.invoiceUrl,
    'invoiceFileId': value.invoiceFileId,
  };
}

