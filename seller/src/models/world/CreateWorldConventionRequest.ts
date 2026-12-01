import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldConventionRequest {
  sceneId: string;
  title: string;
  startsAt: any | null;
  endsAt: any | null;
  entryModel: CreateWorldConventionRequestEntryModelEnum;
  categorySlug?: string | null;
  entryFeeCents?: number | null;
  revenueShareBps?: number | null;
  tableCount?: number;
}

export enum CreateWorldConventionRequestEntryModelEnum {
  Free = 'free',
  Fee = 'fee',
  Invite = 'invite',
  RevenueShare = 'revenue_share'
}

export function CreateWorldConventionRequestFromJSON(json: any): CreateWorldConventionRequest {
  return CreateWorldConventionRequestFromJSONTyped(json, false);
}

export function CreateWorldConventionRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldConventionRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'sceneId': json['sceneId'],
    'title': json['title'],
    'startsAt': json['startsAt'],
    'endsAt': json['endsAt'],
    'entryModel': json['entryModel'],
    'categorySlug': !exists(json, 'categorySlug') ? undefined : json['categorySlug'],
    'entryFeeCents': !exists(json, 'entryFeeCents') ? undefined : json['entryFeeCents'],
    'revenueShareBps': !exists(json, 'revenueShareBps') ? undefined : json['revenueShareBps'],
    'tableCount': !exists(json, 'tableCount') ? undefined : json['tableCount'],
  };
}

export function CreateWorldConventionRequestToJSON(value?: CreateWorldConventionRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'sceneId': value.sceneId,
    'title': value.title,
    'startsAt': value.startsAt,
    'endsAt': value.endsAt,
    'entryModel': value.entryModel,
    'categorySlug': value.categorySlug,
    'entryFeeCents': value.entryFeeCents,
    'revenueShareBps': value.revenueShareBps,
    'tableCount': value.tableCount,
  };
}

