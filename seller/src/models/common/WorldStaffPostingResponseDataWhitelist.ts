import { exists, mapValues } from '../../runtime.ts';
export interface WorldStaffPostingResponseDataWhitelist {
  /**
   * anyone: anybody eligible; people: only `userIds`; team: only the employer's Settings team.
   */
  mode: WorldStaffPostingResponseDataWhitelistModeEnum;
  userIds: Array<string>;
}

export enum WorldStaffPostingResponseDataWhitelistModeEnum {
  Team = 'team',
  Anyone = 'anyone',
  People = 'people'
}

export function WorldStaffPostingResponseDataWhitelistFromJSON(json: any): WorldStaffPostingResponseDataWhitelist {
  return WorldStaffPostingResponseDataWhitelistFromJSONTyped(json, false);
}

export function WorldStaffPostingResponseDataWhitelistFromJSONTyped(json: any, ignoreDiscriminator: boolean): WorldStaffPostingResponseDataWhitelist {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'mode': json['mode'],
    'userIds': json['userIds'],
  };
}

export function WorldStaffPostingResponseDataWhitelistToJSON(value?: WorldStaffPostingResponseDataWhitelist | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'mode': value.mode,
    'userIds': value.userIds,
  };
}

