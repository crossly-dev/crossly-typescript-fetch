import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldGamePackageVersionResponseDataVersions {
  id: string;
  semver: string;
  state: GetWorldGamePackageVersionResponseDataVersionsStateEnum;
  live: boolean;
  note?: string | null;
  decidedAt?: Date | null;
  submittedAt: Date;
  documents: Array<string>;
  maxMinutes?: number | null;
  report: { [key: string]: any; };
}

export enum GetWorldGamePackageVersionResponseDataVersionsStateEnum {
  Draft = 'draft',
  Pending = 'pending',
  Cancelled = 'cancelled',
  Rejected = 'rejected',
  Approved = 'approved',
  Withdrawn = 'withdrawn'
}

export function GetWorldGamePackageVersionResponseDataVersionsFromJSON(json: any): GetWorldGamePackageVersionResponseDataVersions {
  return GetWorldGamePackageVersionResponseDataVersionsFromJSONTyped(json, false);
}

export function GetWorldGamePackageVersionResponseDataVersionsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldGamePackageVersionResponseDataVersions {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'semver': json['semver'],
    'state': json['state'],
    'live': json['live'],
    'note': !exists(json, 'note') ? undefined : json['note'],
    'decidedAt': !exists(json, 'decidedAt') ? undefined : (json['decidedAt'] === null ? null : new Date(json['decidedAt'])),
    'submittedAt': (new Date(json['submittedAt'])),
    'documents': json['documents'],
    'maxMinutes': !exists(json, 'maxMinutes') ? undefined : json['maxMinutes'],
    'report': json['report'],
  };
}

export function GetWorldGamePackageVersionResponseDataVersionsToJSON(value?: GetWorldGamePackageVersionResponseDataVersions | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'semver': value.semver,
    'state': value.state,
    'live': value.live,
    'note': value.note,
    'decidedAt': value.decidedAt === undefined ? undefined : (value.decidedAt === null ? null : value.decidedAt.toISOString()),
    'submittedAt': (value.submittedAt.toISOString()),
    'documents': value.documents,
    'maxMinutes': value.maxMinutes,
    'report': value.report,
  };
}

