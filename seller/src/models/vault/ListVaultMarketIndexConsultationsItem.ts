import { exists, mapValues } from '../../runtime.ts';
import {
  ListVaultMarketIndexConsultationsItemComments,
  ListVaultMarketIndexConsultationsItemCommentsFromJSON,
  ListVaultMarketIndexConsultationsItemCommentsFromJSONTyped,
  ListVaultMarketIndexConsultationsItemCommentsToJSON,
} from './ListVaultMarketIndexConsultationsItemComments.ts';

export interface ListVaultMarketIndexConsultationsItem {
  comments?: Array<ListVaultMarketIndexConsultationsItemComments> | null;
  id: string;
  title: string;
  summary: string;
  proposal: string;
  fromVersion: string;
  toVersion: string;
  opensAt: string;
  closesAt: string;
  status: ListVaultMarketIndexConsultationsItemStatusEnum;
  outcome?: string | null;
  decidedAt?: string | null;
}

export enum ListVaultMarketIndexConsultationsItemStatusEnum {
  Open = 'open',
  Closed = 'closed',
  Withdrawn = 'withdrawn',
  Adopted = 'adopted'
}

export function ListVaultMarketIndexConsultationsItemFromJSON(json: any): ListVaultMarketIndexConsultationsItem {
  return ListVaultMarketIndexConsultationsItemFromJSONTyped(json, false);
}

export function ListVaultMarketIndexConsultationsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketIndexConsultationsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'comments': !exists(json, 'comments') ? undefined : (json['comments'] === null ? null : (json['comments'] as Array<any>).map(ListVaultMarketIndexConsultationsItemCommentsFromJSON)),
    'id': json['id'],
    'title': json['title'],
    'summary': json['summary'],
    'proposal': json['proposal'],
    'fromVersion': json['fromVersion'],
    'toVersion': json['toVersion'],
    'opensAt': json['opensAt'],
    'closesAt': json['closesAt'],
    'status': json['status'],
    'outcome': !exists(json, 'outcome') ? undefined : json['outcome'],
    'decidedAt': !exists(json, 'decidedAt') ? undefined : json['decidedAt'],
  };
}

export function ListVaultMarketIndexConsultationsItemToJSON(value?: ListVaultMarketIndexConsultationsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'comments': value.comments === undefined ? undefined : (value.comments === null ? null : (value.comments as Array<any>).map(ListVaultMarketIndexConsultationsItemCommentsToJSON)),
    'id': value.id,
    'title': value.title,
    'summary': value.summary,
    'proposal': value.proposal,
    'fromVersion': value.fromVersion,
    'toVersion': value.toVersion,
    'opensAt': value.opensAt,
    'closesAt': value.closesAt,
    'status': value.status,
    'outcome': value.outcome,
    'decidedAt': value.decidedAt,
  };
}

