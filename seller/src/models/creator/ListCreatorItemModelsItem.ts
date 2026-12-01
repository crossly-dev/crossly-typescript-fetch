import { exists, mapValues } from '../../runtime.ts';
import {
  ListCreatorItemModelsItemReport,
  ListCreatorItemModelsItemReportFromJSON,
  ListCreatorItemModelsItemReportFromJSONTyped,
  ListCreatorItemModelsItemReportToJSON,
} from './ListCreatorItemModelsItemReport.ts';

export interface ListCreatorItemModelsItem {
  id: string;
  name: string;
  use: ListCreatorItemModelsItemUseEnum;
  sha256: string;
  assetPath: string;
  bytes: number;
  triangles: number;
  status: ListCreatorItemModelsItemStatusEnum;
  reviewNote?: string | null;
  report: ListCreatorItemModelsItemReport;
  submittedAt?: string | null;
  createdAt: string;
  updatedAt: string;
}

export enum ListCreatorItemModelsItemUseEnum {
  Wearable = 'wearable',
  Prop = 'prop'
}/**
*/
export enum ListCreatorItemModelsItemStatusEnum {
  Draft = 'draft',
  InReview = 'in_review',
  Rejected = 'rejected',
  Approved = 'approved'
}

export function ListCreatorItemModelsItemFromJSON(json: any): ListCreatorItemModelsItem {
  return ListCreatorItemModelsItemFromJSONTyped(json, false);
}

export function ListCreatorItemModelsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListCreatorItemModelsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'name': json['name'],
    'use': json['use'],
    'sha256': json['sha256'],
    'assetPath': json['assetPath'],
    'bytes': json['bytes'],
    'triangles': json['triangles'],
    'status': json['status'],
    'reviewNote': !exists(json, 'reviewNote') ? undefined : json['reviewNote'],
    'report': ListCreatorItemModelsItemReportFromJSON(json['report']),
    'submittedAt': !exists(json, 'submittedAt') ? undefined : json['submittedAt'],
    'createdAt': json['createdAt'],
    'updatedAt': json['updatedAt'],
  };
}

export function ListCreatorItemModelsItemToJSON(value?: ListCreatorItemModelsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'name': value.name,
    'use': value.use,
    'sha256': value.sha256,
    'assetPath': value.assetPath,
    'bytes': value.bytes,
    'triangles': value.triangles,
    'status': value.status,
    'reviewNote': value.reviewNote,
    'report': ListCreatorItemModelsItemReportToJSON(value.report),
    'submittedAt': value.submittedAt,
    'createdAt': value.createdAt,
    'updatedAt': value.updatedAt,
  };
}

