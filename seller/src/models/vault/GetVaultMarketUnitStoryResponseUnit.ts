import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketUnitStoryResponseUnit {
  id: string;
  title?: string | null;
  imageUrl?: string | null;
  bookKey?: string | null;
  gradeLabel?: string | null;
  status: string;
  statusLabel: string;
  shelf?: string | null;
  since: string;
  certNo?: string | null;
}

export function GetVaultMarketUnitStoryResponseUnitFromJSON(json: any): GetVaultMarketUnitStoryResponseUnit {
  return GetVaultMarketUnitStoryResponseUnitFromJSONTyped(json, false);
}

export function GetVaultMarketUnitStoryResponseUnitFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketUnitStoryResponseUnit {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'title': !exists(json, 'title') ? undefined : json['title'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
    'bookKey': !exists(json, 'bookKey') ? undefined : json['bookKey'],
    'gradeLabel': !exists(json, 'gradeLabel') ? undefined : json['gradeLabel'],
    'status': json['status'],
    'statusLabel': json['statusLabel'],
    'shelf': !exists(json, 'shelf') ? undefined : json['shelf'],
    'since': json['since'],
    'certNo': !exists(json, 'certNo') ? undefined : json['certNo'],
  };
}

export function GetVaultMarketUnitStoryResponseUnitToJSON(value?: GetVaultMarketUnitStoryResponseUnit | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'title': value.title,
    'imageUrl': value.imageUrl,
    'bookKey': value.bookKey,
    'gradeLabel': value.gradeLabel,
    'status': value.status,
    'statusLabel': value.statusLabel,
    'shelf': value.shelf,
    'since': value.since,
    'certNo': value.certNo,
  };
}

