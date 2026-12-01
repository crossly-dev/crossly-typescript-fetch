import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultReceiptResponseChain,
  GetVaultReceiptResponseChainFromJSON,
  GetVaultReceiptResponseChainFromJSONTyped,
  GetVaultReceiptResponseChainToJSON,
} from './GetVaultReceiptResponseChain.ts';
import {
  GetVaultReceiptResponseEvents,
  GetVaultReceiptResponseEventsFromJSON,
  GetVaultReceiptResponseEventsFromJSONTyped,
  GetVaultReceiptResponseEventsToJSON,
} from './GetVaultReceiptResponseEvents.ts';

export interface GetVaultReceiptResponse {
  receiptNo: string;
  issuer: string;
  form: GetVaultReceiptResponseFormEnum;
  termsVersion: string;
  status: GetVaultReceiptResponseStatusEnum;
  certNo?: string | null;
  bookKey: string;
  title?: string | null;
  imageUrl?: string | null;
  head: string;
  chain: GetVaultReceiptResponseChain;
  events: Array<GetVaultReceiptResponseEvents>;
}

export enum GetVaultReceiptResponseFormEnum {
  NonNegotiable = 'non_negotiable',
  Negotiable = 'negotiable'
}/**
*/
export enum GetVaultReceiptResponseStatusEnum {
  Void = 'void',
  Pledged = 'pledged',
  Issued = 'issued',
  Transferred = 'transferred',
  Surrendered = 'surrendered'
}

export function GetVaultReceiptResponseFromJSON(json: any): GetVaultReceiptResponse {
  return GetVaultReceiptResponseFromJSONTyped(json, false);
}

export function GetVaultReceiptResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultReceiptResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'receiptNo': json['receiptNo'],
    'issuer': json['issuer'],
    'form': json['form'],
    'termsVersion': json['termsVersion'],
    'status': json['status'],
    'certNo': !exists(json, 'certNo') ? undefined : json['certNo'],
    'bookKey': json['bookKey'],
    'title': !exists(json, 'title') ? undefined : json['title'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
    'head': json['head'],
    'chain': GetVaultReceiptResponseChainFromJSON(json['chain']),
    'events': ((json['events'] as Array<any>).map(GetVaultReceiptResponseEventsFromJSON)),
  };
}

export function GetVaultReceiptResponseToJSON(value?: GetVaultReceiptResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'receiptNo': value.receiptNo,
    'issuer': value.issuer,
    'form': value.form,
    'termsVersion': value.termsVersion,
    'status': value.status,
    'certNo': value.certNo,
    'bookKey': value.bookKey,
    'title': value.title,
    'imageUrl': value.imageUrl,
    'head': value.head,
    'chain': GetVaultReceiptResponseChainToJSON(value.chain),
    'events': ((value.events as Array<any>).map(GetVaultReceiptResponseEventsToJSON)),
  };
}

