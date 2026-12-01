import { exists, mapValues } from '../../runtime.ts';
export interface ListDeviceActivityItem {
  id: string;
  kind: ListDeviceActivityItemKindEnum;
  ok: boolean;
  /**
   * keep_warm: the platform visited.
   */
  platform?: string | null;
  /**
   * One line: an error in the computer's own words, a backup's size, a print job's status.
   */
  detail?: string | null;
  at: string;
}

export enum ListDeviceActivityItemKindEnum {
  Print = 'print',
  KeepWarm = 'keep_warm',
  Backup = 'backup'
}

export function ListDeviceActivityItemFromJSON(json: any): ListDeviceActivityItem {
  return ListDeviceActivityItemFromJSONTyped(json, false);
}

export function ListDeviceActivityItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListDeviceActivityItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'kind': json['kind'],
    'ok': json['ok'],
    'platform': !exists(json, 'platform') ? undefined : json['platform'],
    'detail': !exists(json, 'detail') ? undefined : json['detail'],
    'at': json['at'],
  };
}

export function ListDeviceActivityItemToJSON(value?: ListDeviceActivityItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'kind': value.kind,
    'ok': value.ok,
    'platform': value.platform,
    'detail': value.detail,
    'at': value.at,
  };
}

