import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldGamePackageResponseDataVersions {
  id: string;
  semver: string;
  state: string;
  note?: string | null;
  submittedAt: Date;
  report: { [key: string]: any; };
}

export function GetWorldGamePackageResponseDataVersionsFromJSON(json: any): GetWorldGamePackageResponseDataVersions {
  return GetWorldGamePackageResponseDataVersionsFromJSONTyped(json, false);
}

export function GetWorldGamePackageResponseDataVersionsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldGamePackageResponseDataVersions {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'semver': json['semver'],
    'state': json['state'],
    'note': !exists(json, 'note') ? undefined : json['note'],
    'submittedAt': (new Date(json['submittedAt'])),
    'report': json['report'],
  };
}

export function GetWorldGamePackageResponseDataVersionsToJSON(value?: GetWorldGamePackageResponseDataVersions | null): any {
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
    'note': value.note,
    'submittedAt': (value.submittedAt.toISOString()),
    'report': value.report,
  };
}

