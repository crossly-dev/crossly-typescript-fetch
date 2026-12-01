import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldExperienceHttpDomainResponseData {
  id: string;
  domain: string;
  wildcard: boolean;
  state: CreateWorldExperienceHttpDomainResponseDataStateEnum;
  source: CreateWorldExperienceHttpDomainResponseDataSourceEnum;
  reason: string;
  declaredAt: string;
  decidedAt?: string | null;
  note?: string | null;
}

export enum CreateWorldExperienceHttpDomainResponseDataStateEnum {
  Pending = 'pending',
  Rejected = 'rejected',
  Approved = 'approved'
}/**
*/
export enum CreateWorldExperienceHttpDomainResponseDataSourceEnum {
  Api = 'api',
  Studio = 'studio',
  WorldJson = 'world_json'
}

export function CreateWorldExperienceHttpDomainResponseDataFromJSON(json: any): CreateWorldExperienceHttpDomainResponseData {
  return CreateWorldExperienceHttpDomainResponseDataFromJSONTyped(json, false);
}

export function CreateWorldExperienceHttpDomainResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperienceHttpDomainResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'domain': json['domain'],
    'wildcard': json['wildcard'],
    'state': json['state'],
    'source': json['source'],
    'reason': json['reason'],
    'declaredAt': json['declaredAt'],
    'decidedAt': !exists(json, 'decidedAt') ? undefined : json['decidedAt'],
    'note': !exists(json, 'note') ? undefined : json['note'],
  };
}

export function CreateWorldExperienceHttpDomainResponseDataToJSON(value?: CreateWorldExperienceHttpDomainResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'domain': value.domain,
    'wildcard': value.wildcard,
    'state': value.state,
    'source': value.source,
    'reason': value.reason,
    'declaredAt': value.declaredAt,
    'decidedAt': value.decidedAt,
    'note': value.note,
  };
}

